document.onkeydown = function(e){
    console.log("Key code is: " + e.keyCode);
    if(e.keyCode == 32){
        nobita = document.querySelector('.nobita');
        nobita.ClassList.add('animateNobita');
        setTimeout(function(){
            nobita.ClassList.remove('animateNobita');
        },700);

    }
}