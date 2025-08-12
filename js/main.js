
$(".gnb > li").hover(function(){
    $(this).find(".depth2").stop().fadeToggle();
});

/* mgnb */
$(".btn_ham").click(function(){
  $(".dim").fadeIn();
  $(".mgnb_wrap").animate({"right":"0"},1000);
});
$(".mgnb_close").click(function(){
  $(".dim").fadeOut();
  $(".mgnb_wrap").animate({"right":"-100%"},1000);
});


/* search */
$(".btn_search").click(function(){
  $(".search").fadeIn();
}); 
$(".search_close").click(function(){
  $(".search").fadeOut();
}); 



/* visual */
const visual_list = new Swiper(".visual_list",{
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        type: "fraction", // 버튼 종류 설정 'bullets' 'fraction' 'progressbar'
        clickable: true, //버튼 클릭 여부
      },
});

/* info */
const info_list = new Swiper(".info_list",{
    navigation: {
        nextEl: ".info_next",
        prevEl: ".info_prev",
      },
    slidesPerView:1,
    breakpoints: {
      700:{
        slidesPerView:2,
      },
      1200:{
        slidesPerView:3,
      },
    },
    centeredSlides:true,
    loop:true,
});


/* brand */
const brand_txt_list = new Swiper(".brand_txt_list",{
  effect: "fade",
    fadeEffect: {
    crossFade: true
  },
});

const brand_img_list = new Swiper(".brand_img_list",{
  pagination: {
        el: ".swiper-pagination",
        type: "bullets", // 버튼 종류 설정 'bullets' 'fraction' 'progressbar'
        clickable: true, //버튼 클릭 여부
      },
});

// 슬라이드 연결
brand_txt_list.controller.control = brand_img_list
brand_img_list.controller.control = brand_txt_list


/* gallery */
$(".gallery ul li").click(function(){
  $(this).addClass("active").siblings().removeClass("active")
});


