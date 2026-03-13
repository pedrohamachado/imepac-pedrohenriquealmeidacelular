// Simulando um Banco de Dados com Array em memória exigido pelo professor
export const bancoUsuarios: any[] = [];

// Variável para o aplicativo saber quem é a pessoa que entrou com sucesso
export let usuarioLogado: any = null; 

export const setUsuarioLogado = (usuario: any) => {
    usuarioLogado = usuario;
};