
var tl= gsap.timeline()
tl.from("h2",{
     y:-30,
    optacity:0,
     duration:1,
     delay:0.5,
})
tl.from("h4",{
     y:-30,
    optacity:0,
     duration:1,
     stagger:0.3,
     
})
tl.from("h1",{
    y:20,
    opacity:0,
    duration:0.5,
    scale:0.2,

})




tl.to("#box2",{
    x:1000,
    duration:2,


    rotate:360,

})
tl.to("#box3",{
    x:1000,
    duration:2,
    
    rotate:360,
}
)