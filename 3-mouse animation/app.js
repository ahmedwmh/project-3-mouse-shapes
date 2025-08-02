

const body = document.querySelector("body");

body.addEventListener('mousemove',(event)=>{
  const mouse_x = event.clientX; // x
  const mouse_y = event.clientY; // y

  gsap.set('.cursor',{
    x:mouse_x,
    y:mouse_y
  });

  gsap.to(".shape",{
    x:mouse_x,
    y:mouse_y,
    stagger: -0.1,
  })
})