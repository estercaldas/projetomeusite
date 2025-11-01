from flask import Blueprint, render_template, request, session, redirect, flash
from . import auth_bp
from .models import User
from app.utils.decorators import login_required

@auth_bp.route('/')
def home():
    return redirect('/login')

@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '').strip()
        if not username or not password:
            flash('Preencha todos os campos!', 'error')
            return render_template('login.html')

        
        # Autenticação com models.py
        if User.validar_login(username, password):
            session['usuario'] = username
            session['logado'] = True
            flash(f'Bem-vindo, {username}!', 'success')
            return redirect('/calculadora')
        else:
            flash('Usuário ou senha incorretos!', 'error')
    
    return render_template('login.html')

@auth_bp.route('/cadastro', methods=['GET', 'POST'])
def cadastro():
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '').strip()
        confirm_password = request.form.get('confirm_password', '').strip()

        if not username or not password or not confirm_password:
            flash('Preencha todos os campos!', 'error')
            return render_template('cadastro.html')
        
        if password != confirm_password:
            flash('Senhas não coincidem!', 'error')
            return render_template('cadastro.html')
        
        success, message = User.criar_usuario(username, password)
        
        if success:
            flash(message, 'success')
            return redirect('/login')
        else:
            flash(message, 'error')
    
    return render_template('cadastro.html')

@auth_bp.route('/logout')
@login_required
def logout():
    session.clear()
    flash(f'Logout realizado!', 'info')
    return redirect('/login')
