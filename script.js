/* CRÉDITOS DO PROJETO
    ===================
    Autoria do Código e Design de Estrutura: psychotea e Gemini (Google)

    Descrição: Lógica JavaScript para interatividade básica (menu, curtidas, abas).
*/
document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidade de Menu Responsivo (Mobile)
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.querySelector('.navbar nav');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // 2. Simulação de Interações (Curtir)
    document.querySelectorAll('.post-btn.like').forEach(button => {
        button.addEventListener('click', () => {
            let likesText = button.textContent.trim();
            // Pega o número de curtidas após o ícone
            let currentLikes = parseInt(likesText.substring(likesText.indexOf(' ') + 1));
            
            if (button.classList.contains('liked')) {
                // Descurtir
                button.classList.remove('liked');
                button.textContent = `👍 ${currentLikes - 1}`;
                button.style.color = 'var(--secondary-color)';
            } else {
                // Curtir
                button.classList.add('liked');
                button.textContent = `❤️ ${currentLikes + 1}`;
                button.style.color = '#ff6347'; // Cor vermelha para indicar curtido
            }
        });
    });

    // 3. Simulação de Abas do Perfil
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe 'active' de todas as abas
            document.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            // Adiciona a classe 'active' à aba clicada
            button.classList.add('active');
        });
    });

    console.log("Protótipo Frontend Carregado.");
});
