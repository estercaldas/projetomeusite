import json
import os

class User:
    """Modelo para representar um usuário"""
    
    @staticmethod
    def carregar_usuarios():
        """Carrega todos os usuários do JSON"""
        try:
            with open('app/database/usuarios.json', 'r', encoding='utf-8') as f:
                return json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            return {}

    @staticmethod
    def salvar_usuarios(usuarios):
        """Salva usuários no JSON"""
        os.makedirs('app/database', exist_ok=True)
        with open('app/database/usuarios.json', 'w', encoding='utf-8') as f:
            json.dump(usuarios, f, indent=4, ensure_ascii=False)

    @staticmethod
    def criar_usuario(username, password, nome=None):
        """Cria um novo usuário"""
        usuarios = User.carregar_usuarios()
        
        if username in usuarios:
            return False, "Usuário já existe!"
        
        usuarios[username] = {
            'senha': password
        }
        
        User.salvar_usuarios(usuarios)
        return True, "Usuário criado com sucesso!"

    @staticmethod
    def validar_login(username, password):
        """Valida credenciais de login"""
        usuarios = User.carregar_usuarios()
        
        if username in usuarios and usuarios[username]['senha'] == password:
            return True
        return False