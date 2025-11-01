from flask import Blueprint, render_template, session
from . import calculadora_bp
from app.utils.decorators import login_required

@calculadora_bp.route('/calculadora')
@login_required
def index():
    return render_template('index.html', username=session.get('usuario'))

@calculadora_bp.route('/barraredonda')
@login_required
def barra_redonda():
    return render_template('barraredonda.html', username=session.get('usuario'))

@calculadora_bp.route('/tuboretangular')
@login_required
def tubo_retangular():
    return render_template('tuboretangular.html', username=session.get('usuario'))

@calculadora_bp.route('/tuboredondo')
@login_required
def tubo_redondo():
    return render_template('tuboredondo.html', username=session.get('usuario'))

@calculadora_bp.route('/perfilL')
@login_required
def perfil_l():
    return render_template('perfilL.html', username=session.get('usuario'))

@calculadora_bp.route('/vigau')
@login_required
def viga_u():
    return render_template('vigau.html', username=session.get('usuario'))

@calculadora_bp.route('/vigai')
@login_required
def viga_i():
    return render_template('vigai.html', username=session.get('usuario'))