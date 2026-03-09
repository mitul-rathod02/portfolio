/*========= typing animation ======== */
var typed = new Typed(".typing",{
    strings:["","Web Designer","Android Developer", "Web Developer","Graphic Designer","SEO Content Manager", "Wordpress Developer"],
    typeSpeed:100,
    BackSpeed:60,
    loop:true
})


/* nav bar hover */

let section =document.querySelectorAll('section');
let navLinks =document.querySelectorAll('.aside .nav li a');

window.onscroll = () => {
    section.forEach(sec =>{
        let top = window.scrollY;
        let offset = sec.offsetTop;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('.aside .nav li a[href*=' + id + ']').classList.add('active');
            })
        }
    })
}