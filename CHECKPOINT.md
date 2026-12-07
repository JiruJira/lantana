# Lantana • continuidade

## 7 de dezembro de 2026 • retomada

Objetivo: integrar times por workspace na versão desktop, com convites individuais, múltiplos responsáveis e histórico.

Base recuperada: aplicativo instalado 0.2.0 em app/. O planner usa Electron, arquivos JSON locais e anexos por hash. O protótipo HTML foi usado como referência de interação. Dados e anexos de clientes ficam fora do repositório.

Supabase: projeto Lantana na organização JiruJira, São Paulo, custo cotado zero. As três migrações em db/ reproduzem o estado do banco. A autenticação é Supabase Auth. O acesso às demandas usa uma função autenticada que verifica workspace, time, destinatário, atribuição e revisão da tarefa. Convites vinculados ao e-mail e com validade de sete dias.

Verificado: instância ativa e migrações presentes. Interface em cloud.js ainda não integrada ao renderer. Falta validar permissões, formulário, protocolo de convite, executável, persistência e distribuição de e-mail. GitHub acessível mostra apenas Estante e Estante-contexto. Próximo passo: integrar em uma cópia da base e construir pacote separado. A instalação existente serve de retorno. Atualizar este registro antes de distribuir.
