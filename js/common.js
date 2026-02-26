 // 锚点滚动函数
$(function(){
  $('.secondMenu').click(function (e) {
    let scrollEl = '#' + $(this).attr('class').split(' ')[0]
    $('html,body').animate({
      scrollTop: $(scrollEl).offset().top - 138
    }, 1000);
  })
})