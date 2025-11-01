from flask import Blueprint
calculadora_bp = Blueprint('calculadora', __name__)

from . import routes