Diário de bordo – Desenvolvimento do jogo

1 Início do projeto
Comecei o desenvolvimento do jogo com a ideia de criar uma plataforma de apostas virtuais, utilizando moedas fictícias. Inicialmente, concentrei meus esforços na criação da interface, nas funcionalidades principais e na organização dos sistemas de apostas, recompensas e moedas.

2 Desenvolvimento das funcionalidades
Durante o desenvolvimento, implementei diferentes funcionalidades, como cadastro, login, sistema de moedas, experiência, missões e recompensas. Aos poucos, o jogo foi ganhando forma e ficando mais completo. Entretanto, percebi que precisava encontrar uma maneira de salvar os dados dos jogadores para que eles não fossem perdidos ao fechar o jogo.

3 Primeiras dificuldades com o armazenamento de dados
Um dos primeiros grandes problemas foi fazer com que as informações dos jogadores fossem armazenadas corretamente. Inicialmente, os dados ficavam salvos no próprio navegador, o que significava que não existia um compartilhamento real entre diferentes jogadores. Isso também dificultava a criação de um ranking global.

4 Tentativa de colocar o jogo online
Quando chegou o momento de publicar o jogo na internet, começaram a aparecer dificuldades que eu não havia previsto. Precisei aprender a utilizar o GitHub para armazenar os arquivos do projeto e a Vercel para hospedar o jogo. Tive problemas durante a conexão entre as plataformas, principalmente porque meu repositório possuía apenas o arquivo principal do jogo. Foi necessário entender como funcionava o processo de publicação e configuração para conseguir disponibilizá-lo online.

5 Problemas com o ranking
Uma das maiores dificuldades foi fazer o ranking funcionar corretamente. A ideia era permitir que todos os jogadores aparecessem em uma classificação global, mas o sistema inicial não conseguia compartilhar os resultados entre diferentes dispositivos. Além disso, percebi que alguns bots poderiam aparecer no ranking, prejudicando a classificação. Também precisei pensar em uma maneira de registrar o total de moedas conquistadas, sem considerar apenas o saldo atual do jogador.

6 Integração com o Supabase
Para solucionar os problemas de armazenamento, comecei a utilizar o Supabase como banco de dados. Essa etapa foi bastante complicada, pois precisei aprender sobre tabelas, permissões, autenticação e políticas de segurança. Também enfrentei dificuldades para conectar o banco ao código do jogo e garantir que os dados fossem enviados e recuperados corretamente.

7 Problemas com segurança e permissões
Durante a configuração do Supabase, descobri que não bastava criar as tabelas: também era necessário configurar corretamente as permissões de acesso. Comecei a analisar as políticas RLS, os privilégios dos usuários e as funções do banco de dados. Essa parte exigiu bastante atenção, porque uma configuração incorreta poderia permitir alterações indevidas nos dados dos jogadores ou impedir o funcionamento do jogo.

8 Tentativas de corrigir os erros
Durante todo o processo, precisei realizar diversos testes, modificar códigos e investigar mensagens de erro. Algumas soluções que pareciam funcionar inicialmente acabavam causando outros problemas. Em determinados momentos, precisei voltar etapas e revisar configurações que já havia feito. Mesmo assim, continuei tentando encontrar soluções sem precisar reconstruir todo o projeto do zero.

9 Situação atual do projeto
Atualmente, o jogo já possui sua estrutura principal desenvolvida e está publicado online. Entretanto, ainda existem ajustes importantes relacionados ao banco de dados, à segurança e ao funcionamento do ranking. O projeto me mostrou que desenvolver um jogo não envolve apenas programar suas funcionalidades, mas também garantir que tudo funcione corretamente quando outras pessoas começam a utilizá-lo.

10 Aprendizados
Com esse projeto, aprendi que o desenvolvimento de um sistema exige paciência, pesquisa e persistência. Enfrentei dificuldades que não imaginava encontrar, principalmente na publicação online e na integração com o banco de dados. Apesar dos problemas, consegui adquirir conhecimentos sobre HTML, CSS, JavaScript, GitHub, Vercel e Supabase, além de compreender melhor como funciona o desenvolvimento de aplicações online.
