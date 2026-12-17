// Ajuste local para o Arauto funcionar no Windows (Git Bash + ffplay + voz do Windows).
// No Mac nada muda: /bin/bash responde e o resto segue o caminho original.

type Rodar = (
  argv: readonly string[],
  init?: { env?: Record<string, string>; timeoutMs?: number; stdin?: string },
) => Promise<{ exitCode: number | null; stdout: string; stderr: string }>

export const BASH_GIT = 'C:\\Program Files\\Git\\bin\\bash.exe'
const POWERSHELL = 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe'

export type Bash = { caminho: string; windows: boolean }

let descoberto: Promise<Bash> | null = null

// Descobre uma vez qual bash usar e se ele roda no Windows (MSYS/MinGW).
export const descobrirBash = (rodar: Rodar): Promise<Bash> =>
  (descoberto ??= (async () => {
    for (const caminho of ['/bin/bash', BASH_GIT]) {
      try {
        const r = await rodar([caminho, '-c', 'uname -s'], { timeoutMs: 10_000 })
        if (r.exitCode === 0) return { caminho, windows: /MINGW|MSYS|CYGWIN/i.test(r.stdout) }
      } catch {
        // tenta o próximo
      }
    }
    return { caminho: '/bin/bash', windows: false }
  })())

// Troca /bin/bash pelo bash que existe nesta máquina.
export const trocarBash = async (rodar: Rodar, argv: readonly string[]): Promise<readonly string[]> =>
  argv[0] === '/bin/bash' ? [(await descobrirBash(rodar)).caminho, ...argv.slice(1)] : argv

// Para o script de fala no Windows: acha o bash pelo marcador na linha de comando e manda TERM
// (o trap do script derruba a árvore toda com taskkill).
export const PARAR_NO_WINDOWS = `for p in /proc/[0-9]*; do
  pid="\${p#/proc/}"; [ "$pid" = "$$" ] && continue
  tr '\\0' ' ' < "$p/cmdline" 2>/dev/null | grep -q -- "$1" && kill -TERM "$pid" 2>/dev/null
done; true`

// Voz de reserva no Windows: System.Speech, preferindo uma voz pt-BR se houver.
// O texto vai por variável de ambiente, nunca pela linha de comando.
export const falarNoWindows = async (rodar: Rodar, texto: string): Promise<void> => {
  const m = texto.match(/^\[\[rate (\d+)\]\]\s*/)
  const ppm = m ? Number(m[1]) : 185
  const limpo = m ? texto.slice(m[0].length) : texto
  const rate = Math.max(-10, Math.min(10, Math.round((ppm - 185) / 20)))
  const ps =
    'Add-Type -AssemblyName System.Speech; ' +
    '$s = New-Object System.Speech.Synthesis.SpeechSynthesizer; ' +
    "try { $s.SelectVoiceByHints('NotSet', 'NotSet', 0, [Globalization.CultureInfo]'pt-BR') } catch {}; " +
    '$s.Rate = [int]$env:ARAUTO_RATE; $s.Speak($env:ARAUTO_TEXTO)'
  const r = await rodar([POWERSHELL, '-NoProfile', '-NonInteractive', '-Command', ps], {
    env: { ARAUTO_TEXTO: limpo, ARAUTO_RATE: String(rate) },
    timeoutMs: 120_000,
  })
  if (r.exitCode !== 0) throw new Error(`voz do Windows falhou: ${(r.stderr || r.stdout).trim().slice(0, 160)}`)
}
