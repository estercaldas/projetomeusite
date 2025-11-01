from functools import wraps
from flask import session, redirect, flash

def login_required(f):
    """Decorator para proteger rotas - requer login"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        print("🛡️ DEBUG: Verificando se usuário está logado...")
        print(f"🛡️ DEBUG: session['logado'] = {session.get('logado')}")
        
        if not session.get('logado'):
            print("🛡️ DEBUG: USUÁRIO NÃO LOGADO! Redirecionando para login...")
            flash('Faça login para acessar esta página!', 'error')
            return redirect('/login')
        
        print("🛡️ DEBUG: Usuário logado, acesso permitido!")
        return f(*args, **kwargs)
    return decorated_function