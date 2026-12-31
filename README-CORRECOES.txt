AUTOSOUND PRO — pacote revisado

Arquivos:
- index.html
- app.js
- style.css
- manifest.json

O QUE FOI ALTERADO
1. A verificação do perfil administrativo agora interpreta booleanos estritamente. Valores como false, "false", null e 0 não habilitam a área administrativa.
2. A navegação e a função de carregamento do painel também bloqueiam perfis que não sejam administradores.
3. O seletor de veículos usa quatro PNGs transparentes encontrados na biblioteca Mint. São renders 3D realistas genéricos, não fotografias de modelos/marcas específicos. A biblioteca informa licença CC0 1.0 para uso comercial.
4. O cliente pode tocar em “Ativar notificações de andamento”. Com a permissão concedida, recebe notificações do navegador e avisos dentro do app para: agendamento confirmado, início da instalação e pronto para retirada.
5. O cliente recebe as mudanças por Supabase Realtime enquanto o app está aberto/conectado.

IMPORTANTE SOBRE NOTIFICAÇÕES
Este pacote implementa notificações em primeiro plano (app aberto e conectado). Notificações push mesmo com o app fechado exigem Service Worker, chave VAPID, armazenamento de assinaturas e uma função backend/Edge Function para enviar Web Push. Isso não pode ser ativado apenas com o JavaScript do navegador.

IMPORTANTE SOBRE ADMINISTRAÇÃO E SEGURANÇA
A correção esconde e bloqueia a interface administrativa no cliente, mas a segurança real precisa estar nas políticas RLS do Supabase. Verifique em perfis_som se a coluna admin do usuário está realmente false (booleano) e configure políticas para que somente usuários autorizados possam listar/alterar/excluir todos os serviços. Não confie apenas em esconder botões no frontend.

IMAGENS
As imagens vêm de https://mint.gg/free-3d-models/png/ e são renders transparentes 1200x1200 com licença CC0 1.0, conforme a página da coleção. Não representam modelos comerciais específicos.
