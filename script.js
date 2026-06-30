const inp = document.querySelector(".password")
const checkBtn = document.querySelector(".check")
const error = document.querySelector(".error")

checkBtn.addEventListener('click', () => {

  if (inp.value.replace(/[0-9]/g, '') === inp.value) {
    // console.log("Пароль должен содержать цифры")
    error.innerText = "Пароль должен содержать цифры"
  }else if (inp.value.replace(/[A-Z]/g, "") === inp.value) {
    // console.log("Пароль должен содержать заглавные буквы")
    error.innerText = "Пароль должен содержать заглавные буквы"
  }else if (inp.value.replace(/[a-z]/g, '') === inp.value) {
//   console.log("Пароль должен содержать прописные буквы")
  error.innerText = "Пароль должен содержать прописные буквы"
  }else if (inp.value.replace(/[!@#$%^&*'`:;]/g) === inp.value) {
//   console.log("Пароль должен содержать спец символы")
  error.innerText = "Пароль должен содержать спец символы"
  }else if (inp.value.length < 8) {
    // console.log("Пароль слишком короткий")
    error.innerText = "Пароль слишком короткий"
  }else{
    error.innerText = ""
  }

})