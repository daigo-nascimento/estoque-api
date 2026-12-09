import db from '../database/database.js'
class UsuarioModel{

    constructor({
        id,
        nome,
        email,
        senha
    } = {}){
        this.id = id 
        this.nome = nome
        this.email = email
        this.senha = senha



    }

    criar(){
        return db('usuarios')
        .insert(this)
        .then(result => {
            delete this.senha
            this.id = result[0]
        })
        
    }
    alterar(){}
    apagar(){}
    listar(){}      
    buscarPorId(){
        db('usuarios')
            .select('id', 'nome', 'email')
            .where({id: this.id})
    }
}

export default UsuarioModel