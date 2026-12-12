const btn = document.getElementById(`btnMenu`);
const btncerrar = document.getElementById (`btnCerrar`);
const menu = document.getElementById(`menu`);
const enlacesMenu = document.querySelectorAll(`#menu a`);

btn.addEventListener(`click`, (e) => {
    e.stopPropagation();

    menu.classList.add(`activo`);
    document.body.classList.toggle(`no-scroll`);
    btncerrar.classList.add(`activo`);

});
btncerrar.addEventListener(`click`, (e) => {
    e.stopPropagation();

    menu.classList.remove(`activo`);
    document.body.classList.toggle(`no-scroll`);

});
document.addEventListener(`click`, (e) => {
    if (!menu.contains(e.target) && !btn.contains(e.target)) {
        if(
        menu.classList.contains(`activo`)){
        btn.classList.remove(`activo`);
    
    document.body.classList.toggle(`no-scroll`);
        }
    }
});

enlacesMenu.forEach((enlace) => {
    enlace.addEventListener(`click`, () => {
        menu.classList.remove(`activo`);
        document.body.classList.remove(`no-scroll`);
    });
});




