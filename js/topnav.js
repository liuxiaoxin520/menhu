window.onload = function () {
  window.scrollTo(0, 0);
}

function showSecondMenu(type){
  if(type == 'solution'){
    $('.solution-second-menu').css('display','block')
  }
  if(type == 'product'){
    $('.product-second-menu').css('display','block')
  }
}

function hideSecondMenu(type){
  if(type == 'solution'){
    $('.solution-second-menu').css('display','none')
  }
  if(type == 'product'){
    $('.product-second-menu').css('display','none')
  }
}
