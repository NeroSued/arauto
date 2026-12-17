# Arauto

**O Claude Code avisa falando.** Você deixa a tarefa rodando, vai fazer outra coisa, e o Arauto te chama quando termina, quando precisa de você ou quando algo dá errado. A voz vem da [Fish Audio](https://fish.audio), modelo **Drama 3**, com emoção escolhida pelo próprio Claude.

Um mod do Claude Code (funciona no terminal e na aba Code do app Claude no Mac). Precisa do Claude Code 2.1.330 ou mais novo (`claude update`).

![Painel do Arauto](imagens/painel.png)

## O que ele faz

| Função | O que faz |
|---|---|
| Aviso de fim de tarefa | Fala até duas frases curtas quando termina, no tom do resultado |
| Resposta falada | Um resumo falado da resposta, em vez de ler tudo |
| Preciso de você | Avisa com urgência quando vai pedir permissão; o cartão fica âmbar |
| Erro com gravidade | Quando um comando falha, resume em uma frase |
| Vozes por agente | Cada subagente fala com uma voz |
| Ferramenta falar | O próprio Claude decide quando avisar e com que emoção |
| Tema de personagem | Uma saudação ao abrir a sessão |
| Pensamento | Desligado por padrão. Ligado, conta de passagem o que está pensando no meio de tarefas com várias etapas. O nível escolhe quanto: Só o essencial (descobertas e mudanças de plano, no máximo a cada 2 min), Normal (também o fim de cada etapa grande, a cada 1 min) ou Tudo (quase cada passo, a cada 20 s) |
| `/resumo` | Resumo do que rodou, em formato de podcast com duas vozes |
| `/arauto off` | Desliga o Arauto em todas as sessões: não fala, não gasta crédito e o painel não abre mais sozinho. O botão Desligar do painel faz o mesmo |
| `/arauto on` | Liga de novo e abre o painel (`/arauto` sozinho também liga, se estiver desligado) |
| `/voz` | Mudo só nesta sessão, ou troca a voz (`/voz fish`, `/voz mac`) |

![Cartão Preciso de você](imagens/preciso-de-voce.png)

Nunca fala código, caminhos, links, chaves, tokens ou senhas. Se a Fish falhar, a mesma frase sai na voz do Mac.

## Instalar

1. **Chave da Fish Audio.** Crie em [fish.audio › Desenvolvedor › Chaves API](https://fish.audio/app/api-keys/). A API é paga por uso, sem assinatura; uma fala do Arauto custa uma fração de centavo.
2. **Guarde a chave.** O jeito mais simples: depois de instalar, abra o painel do Arauto, em **Configurações › Chave da Fish Audio**, cole a chave e clique em Salvar. O Arauto testa a chave na Fish antes de guardar e depois mostra só o começo (`sk-fish-••••••••`). Pelo mesmo lugar você troca ou apaga a chave quando quiser.

   Se preferir que ela não apareça na tela nem por um instante, guarde pelo Terminal (cole quando pedir e aperte Enter):

   ```zsh
   mkdir -p ~/.config/arauto && read -s "k?Chave da Fish Audio: " && printf 'Authorization: Bearer %s\n' "$k" > ~/.config/arauto/fish-audio.header && chmod 600 ~/.config/arauto/fish-audio.header && unset k && echo ok
   ```

3. **Instale o mod** (no terminal):

   ```
   claude plugin install arauto --marketplace mackswendhell/arauto
   ```

   Responda `y` para adicionar o marketplace e Enter no escopo de usuário. Ele passa a rodar em toda sessão nova do Claude Code neste Mac.

4. **Opcional, para começar a falar mais rápido:** `brew install mpg123`.

A chave fica em `~/.config/arauto/fish-audio.header`, só com permissão para o seu usuário, e não passa pelo Claude. Sem chave, o Arauto fala com a voz do Mac.

**Modelo da Fish:** no painel, em **Voz e persona › Modelo da Fish**, escolha entre o `drama-3` (padrão, mais expressivo, pago) e o `s3-pro-free` (grátis, com limite de uso justo da Fish). No grátis o painel não conta gasto.

**No Windows:** precisa do [Git for Windows](https://git-scm.com/download/win) (o Arauto usa o Git Bash) e do `ffplay` para tocar a Fish (`winget install Gyan.FFmpeg`). A voz de reserva é a do próprio Windows, de preferência uma voz em português (Microsoft Maria).

Abra uma sessão nova: o painel do Arauto aparece na lateral. `/arauto` abre o painel a qualquer momento. Para tirar o Arauto do caminho sem desinstalar, `/arauto off`; para voltar, `/arauto on`.

## Vozes

Vêm prontas três vozes da biblioteca da Fish (Mordomo de IA, Narrador e Voz feminina). Para trocar, use o painel em **Voz e persona**, ou peça ao Claude: "troca a voz do Arauto por outra da biblioteca da Fish".

## Quer um mod seu?

O Arauto nasceu de um pedido em linguagem natural ao próprio Claude Code: "cria um mod chamado Arauto que dá voz para você…". O arquivo [ideia-do-mod.md](ideia-do-mod.md) é a ideia que ele seguiu. Dá para pedir um mod para qualquer coisa do mesmo jeito.

---

**English:** Arauto is a Claude Code mod that speaks: it tells you out loud when a task finishes, when it needs your approval, or when something fails, using the Fish Audio **Drama 3** model with emotion chosen by Claude. Store your Fish Audio key with step 2, then `claude plugin install arauto --marketplace mackswendhell/arauto`.
