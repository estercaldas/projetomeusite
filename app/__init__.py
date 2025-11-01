import os
from flask import Flask

def create_app():
    # Configuração CORRETA das pastas
    base_dir = os.path.dirname(os.path.abspath(__file__))
    template_dir = os.path.join(base_dir, '..', 'templates')
    static_dir = os.path.join(base_dir, '..', 'static')
    
    app = Flask(__name__, 
                template_folder=template_dir,
                static_folder=static_dir)
    
    app.secret_key = 'japungu_secret_2024'
    
    # Registrar blueprints
    from app.auth import auth_bp
    from app.calculadora import calculadora_bp
    from .materiais.routes import materiais_bp
    app.register_blueprint(auth_bp)
    app.register_blueprint(calculadora_bp)
    app.register_blueprint(materiais_bp)
    
    return app