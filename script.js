
const login_mail = "j@gmail.com"
const login_pass = "password"

const login = document.getElementById('button')
if(login != null){
    login.addEventListener('click', function(){
        mail = document.getElementById('mail').value
        pass = document.getElementById('password').value
    if (mail == login_mail && pass == login_pass){
            window.location = "kfc.html"
            sessionStorage.setItem('session','yes')
        }
        })
    }


const theme = document.getElementById('select_theme')
theme.addEventListener('change', function() {
    if (theme.value === 'Dark'){
        document.body.classList.remove('bg-light');
    
        document.body.classList.add('bg-dark');
    }

    else if(theme.value === 'Light'){
        document.body.classList.remove('bg-dark')

        document.body.classList.add('bg-light')
    }
})

