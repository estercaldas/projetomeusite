from flask import Blueprint, render_template

materiais_bp = Blueprint('materiais', __name__)

@materiais_bp.route('/')
def index():
    return render_template('index.html')

@materiais_bp.route('/<material>')
def carregar_material(material):
    templates = {
        'barra-quadrada': 'materiais/barraquadrada.html',
        'barra-redonda': 'materiais/barraredonda.html',
        'tubo-retangular': 'materiais/tuboretangular.html',
        'tubo-redondo': 'materiais/tuboredondo.html',
        'perfil-l': 'materiais/perfilL.html',
        'viga-u': 'materiais/vigau.html',
        'viga-i': 'materiais/vigai.html'
    }
    
    template = templates.get(material, 'materiais/barraquadrada.html')
    return render_template(template)