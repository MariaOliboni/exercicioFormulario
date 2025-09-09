const form = document.querySelector('#form');

form.addEventListener('submit', function(e) {
    
    e.preventDefault();

    const fields = [
        { 
            id: 'nome', 
            label: 'Nome', 
            validador: nameIsValid },
        { 
            id: 'sobrenome', 
            label: 'Sobrenome',
            validador: nameIsValid },
        { 
            id: 'rg', 
            label: 'RG', 
            validador: rgIsValid },
        { 
            id: 'cpf', 
            label: 'CPF', 
            validador: cpfIsValid },
        { 
            id: 'email', 
            label: 'E-mail', 
            validador: emailIsValid },
        { 
            id: 'telefone', 
            label: 'Telefone', 
            validador: telefoneIsValid },
        {
            id: 'residencia', 
            label: 'Residencia', 
            validador: selectIsValid },
        { 
            id: 'endereco', 
            label: 'Endereço', 
            validador: requiredField },
        { 
            id: 'complemento', 
            label: 'Complemento', 
            validador: requiredField },
        {
            id: 'estado', 
            label: 'Estado', 
            validador: selectIsValid },
        { 
            id: 'cidade', 
            label: 'Cidade', 
            validador: requiredField },
        { 
            id: 'cep', 
            label: 'CEP', 
            validador: cepIsValid },


        { 
            id: 'curso', 
            label: 'Curso', 
            validador: requiredField },
        { 
            id: 'anoDeConclusao', 
            label: 'Ano de Conclusão', 
            validador: anoIsValid }
    ];

    const iconeErro = '<i class="fa-solid fa-circle-exclamation"></i>';

    fields.forEach(function(field){
        const input = document.getElementById(field.id);
        const inputValue = input.value;
        const inputBox = input.closest('.input_box');
        
        const erroSpan = inputBox.querySelector('.erro');
        erroSpan.innerHTML = '';
        
        inputBox.classList.remove('invalid');
        inputBox.classList.add('valid');
        
        const fieldValidador = field.validador(inputValue)
        if (!fieldValidador.isValid){
            erroSpan.innerHTML = `${iconeErro} ${fieldValidador.errorMensagem}`
            inputBox.classList.add('invalid');
            inputBox.classList.remove('valid');
            return;
        }   
    })    


})


function isEmpty(value){
    return value === ''
    }
    
function nameIsValid(value){
    const validador = {
    isValid : true,
    errorMensagem : null
    }
    
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }
    
    const min = 3;
    if (value.length < min){
        validador.isValid = false;
        validador.errorMensagem = `O campo deve ter no mínimo ${min} caracteres`;
        return validador;
        
    }
    
    const regex = /^[a-zA-Z\u00C0-\u00FF\s'-]+$/;
    if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =" O campo deve conter apenas letras.";
    }
    return validador;
}

function rgIsValid(value){
    const validador = {
        isValid : true,
        errorMensagem : null
        }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const regex = /^\d{1,2}\.?\d{3}\.?\d{3}[-]?[\dX]$/;
    if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =
        `O campo deve conter: <br/>
        - Apenas numeros <br/>
        - Seguir o padrão brasileiro do Rg (00.000.000-0)`
    }
    return validador;
}


function cpfIsValid(value){
    const validador = {
        isValid : true,
        errorMensagem : null
        }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const regex = /^(\d{3}\.?\d{3}\.?\d{3}-?\d{2})$/;    if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =
        `O campo deve conter: <br/>
        - Apenas numeros <br/>
        - Seguir o padrão brasileiro do Cpf (000.000.000-00)`
    }
    return validador;
}

function emailIsValid (value){
    const validador ={
        isValid: true,
        errorMensagem: null
    }
    if (isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = ' o campo é obrigatório!';
        return validador;
    }

    const regex = new RegExp("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$");
    if (!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O e-mail precisa ser válido!';
        return validador;
    }

return validador;
}

function telefoneIsValid(value){
    const validador = {
        isValid : true,
        errorMensagem : null
        }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const regex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
        if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =
        `O campo deve conter: <br/>
        - Apenas numeros <br/>
        - Seguir o padrão de telefone (99)9999-9999`
    }
    return validador;
}


function selectIsValid(value){
    const validador = {
        isValid : true,
        errorMensagem : null
    }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }
    return validador;
}

function requiredField(value){
    const validador = {
        isValid : true,
        errorMensagem : null
        }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const regex = /^[\p{L}\s]+$/u;
    if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =
        `O campo deve conter apenas letras`
    }
    return validador;

}

function cepIsValid(value){
    const validador = {
        isValid : true,
        errorMensagem : null
        }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }

    const regex = /^\d{5}-\d{3}$/;
    if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =
        `O campo deve conter: <br/>
        - Apenas numeros <br/>
        - Seguir o padrão de CEP (00000-000)`
    }
    return validador;
}

function anoIsValid(value){
    const validador = {
        isValid : true,
        errorMensagem : null
        }
        
    if(isEmpty(value)){
        validador.isValid = false;
        validador.errorMensagem = 'O campo é obrigatório!'
        return validador;
    }
    const ano = parseInt(value, 10);
    if(ano < 1940 || ano > 2025){
        validador.isValid = false;
        validador.errorMensagem = 'Data Inválida!'
        return validador;
    }
    const regex = /^\d{4}$/;
    if(!regex.test(value)){
        validador.isValid = false;
        validador.errorMensagem =
        `O campo deve conter apenas numeros`
    }
return validador;
}
    



    
