// Validar formulário de login
const formLogin = document.querySelector('.login-form');
if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
        const email = document.getElementById('email').value.trim();
        const senha = document.getElementById('senha').value.trim();

        if (!email || !senha) {
            e.preventDefault();
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }

        if (email.length < 3) {
            e.preventDefault();
            alert('Email ou usuário deve ter pelo menos 3 caracteres!');
            return;
        }

        if (senha.length < 6) {
            e.preventDefault();
            alert('Senha deve ter pelo menos 6 caracteres!');
            return;
        }
    });
}

// Validar formulário de registro
const formRegistro = document.querySelector('.register-form');
if (formRegistro) {
    formRegistro.addEventListener('submit', function(e) {
        const nome = document.getElementById('nome').value.trim();
        const profissao = document.getElementById('profissao').value;
        const email = document.getElementById('email').value.trim();
        const confirmarEmail = document.getElementById('confirmar-email').value.trim();
        const senha = document.getElementById('senha').value;
        const confirmarSenha = document.getElementById('confirmar-senha').value;
        const termos = document.getElementById('termos').checked;

        // Validações básicas
        if (!nome || !profissao || !email || !confirmarEmail || !senha || !confirmarSenha) {
            e.preventDefault();
            alert('Por favor, preencha todos os campos obrigatórios!');
            return;
        }

        if (nome.length < 5) {
            e.preventDefault();
            alert('Nome deve ter pelo menos 5 caracteres!');
            return;
        }

        if (!isValidEmail(email)) {
            e.preventDefault();
            alert('Por favor, digite um email válido!');
            return;
        }

        if (email !== confirmarEmail) {
            e.preventDefault();
            alert('Os emails não correspondem!');
            return;
        }

        if (senha.length < 6) {
            e.preventDefault();
            alert('Senha deve ter pelo menos 6 caracteres!');
            return;
        }

        if (senha !== confirmarSenha) {
            e.preventDefault();
            alert('As senhas não correspondem!');
            return;
        }

        if (!termos) {
            e.preventDefault();
            alert('Você deve concordar com os termos e condições!');
            return;
        }

        // Se passou em todas as validações
        alert('Conta criada com sucesso! Redirecionando para login...');
        // Redirecionar para login após sucesso
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// Função para validar email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validação em tempo real para confirmação de email
const inputEmail = document.getElementById('email');
const inputConfirmarEmail = document.getElementById('confirmar-email');

if (inputConfirmarEmail) {
    inputConfirmarEmail.addEventListener('blur', function() {
        if (inputEmail && inputEmail.value !== this.value && this.value !== '') {
            this.style.borderColor = '#ff6b6b';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
    });
}

// Validação em tempo real para confirmação de senha
const inputSenha = document.getElementById('senha');
const inputConfirmarSenha = document.getElementById('confirmar-senha');

if (inputConfirmarSenha) {
    inputConfirmarSenha.addEventListener('blur', function() {
        if (inputSenha && inputSenha.value !== this.value && this.value !== '') {
            this.style.borderColor = '#ff6b6b';
        } else {
            this.style.borderColor = '#e0e0e0';
        }
    });
}
