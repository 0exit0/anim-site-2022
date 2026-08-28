let canvas, ctx, y = 100, xSm = -500, xB = 1600, catY = 900, i = 0, eyeX = 925;

window.onload = function () {
    canvas = document.getElementById("ctx");
    ctx = canvas.getContext("2d");

    draw();
  };



function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 10, 100);
    ctx.fill();
    ctx.closePath();
}


function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    
    //Небо
    ctx.fillStyle = 'rgb(134, 201, 227)';
    ctx.fillRect(0, 0, 1200, 800);

    //Трава
    ctx.fillStyle = 'rgb(6, 104, 57)';
    ctx.fillRect(0, 350, 1200, 450);

    //Дом
    //Сам дом
    ctx.fillStyle = 'rgb(248, 147, 29)';
    ctx.fillRect(430, 220, 200, 200);

    //Труба
    ctx.fillStyle = 'rgb(148, 149, 153)';
    ctx.fillRect(585, 60, 20, 120);

    //Крыша
    ctx.fillStyle = 'rgb(192, 29, 45)';
    ctx.beginPath();
    ctx.moveTo(400, 220);
    ctx.lineTo(530, 50);
    ctx.lineTo(660, 220);
    ctx.fill();
    ctx.closePath();

    //Окно
    ctx.fillStyle = 'white';
    ctx.fillRect(465, 255, 130, 130);

    ctx.fillStyle = 'rgb(175, 224, 241)';
    ctx.fillRect(475, 265, 50, 50);
    ctx.fillRect(535, 265, 50, 50);
    ctx.fillRect(475, 325, 50, 50);
    ctx.fillRect(535, 325, 50, 50);

    //Ступени
    ctx.fillStyle = 'rgb(148, 149, 153)';
    ctx.beginPath();
    ctx.moveTo(630, 420);
    ctx.lineTo(730, 420);
    ctx.lineTo(730, 400);
    ctx.lineTo(680, 400);
    ctx.lineTo(680, 380);
    ctx.lineTo(630, 380);
    ctx.fill();
    ctx.closePath();

    //Дерево-1
    //Ствол
    ctx.fillStyle = 'rgb(119, 76, 42)';
    ctx.fillRect(300, 200, 30, 200);
    //Крона
    drawCircle(315, 150, 100, 'rgb(0, 166, 80)');

    //Дерево-2
    //Ствол
    ctx.fillStyle = 'rgb(119, 76, 42)';
    ctx.fillRect(1000, 200, 30, 200);
    //Крона
    drawCircle(1015, 150, 100, 'rgb(0, 166, 80)');

    //Куст
    ctx.strokeStyle = 'rgb(59, 36, 18)';
    ctx.lineWidth = 5;
    ctx.setLineDash([0]);
    ctx.beginPath();
    ctx.moveTo(850, 440);
    ctx.lineTo(820, 320);
    ctx.moveTo(850, 440);
    ctx.lineTo(850, 320);
    ctx.moveTo(850, 440);
    ctx.lineTo(880, 320);
    ctx.stroke();
    ctx.closePath();
    drawCircle(850, 320, 70, 'rgb(141, 199, 63)');

    //Дорога
    ctx.fillStyle = 'rgb(58, 58, 60)';
    ctx.fillRect(0, 500, 1200, 250);

    //Разметка
    ctx.strokeStyle = 'white';
    ctx.setLineDash([60, 50]);
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(0, 625);
    ctx.lineTo(1200, 625);
    ctx.closePath();
    ctx.stroke();

    if (xSm > canvas.width) xSm = -500;
    xSm += 15;

    //Легковая

    //Колеса
    drawCircle(xSm + 75, 550, 50, 'black'); //125
    drawCircle(xSm + 75, 550, 30, 'grey');

    drawCircle(xSm + 275, 550, 50, 'black'); //325
    drawCircle(xSm + 275, 550, 30, 'grey');

    //Кузов
    ctx.fillStyle = 'rgb(45, 49, 146)';
    ctx.beginPath();
    ctx.moveTo(xSm, 540); //50 540
    ctx.lineTo(xSm, 450);
    ctx.lineTo(xSm + 50, 450); //100
    ctx.lineTo(xSm + 50, 370);
    ctx.lineTo(xSm + 230, 370); //280
    ctx.lineTo(xSm + 230, 450);
    ctx.lineTo(xSm + 370, 450); //420
    ctx.lineTo(xSm + 370, 540);
    ctx.lineTo(xSm, 540);
    ctx.fill();
    ctx.closePath();


    //Стекла
    ctx.fillStyle = 'rgb(163, 220, 239)';
    ctx.fillRect(xSm + 60, 385, 75, 75); //110
    ctx.fillRect(xSm + 145, 385, 75, 75); //195
    window.requestAnimationFrame(draw);

    
    if (xB < -540) xB = 1500;
    xB -= 10;
        //Колеса грузовика
    drawCircle(xB + 100, 670, 50, 'black'); //700
    drawCircle(xB + 100, 670, 30, 'grey'); //700

    drawCircle(xB + 320, 670, 50, 'black'); //920
    drawCircle(xB + 320, 670, 30, 'grey'); //920

    drawCircle(xB + 500, 670, 50, 'black'); //1100
    drawCircle(xB + 500, 670, 30, 'grey'); //1100

    //Кузов грузовика
    ctx.fillStyle = 'rgb(101, 45, 144)';
    ctx.beginPath();
    ctx.moveTo(xB - 30, 650); //570
    ctx.lineTo(xB - 30, 530); //570
    ctx.lineTo(xB + 100, 530); //700
    ctx.lineTo(xB + 100, 420); //700
    ctx.lineTo(xB + 250, 420); //850
    ctx.lineTo(xB + 250, 650); //850
    ctx.fill();
    ctx.closePath();

    //Прицеп
    ctx.fillStyle = 'rgb(156, 134, 121)';
    ctx.fillRect(xB + 260, 500, 300, 150); //860

    //Стекло грузовика
    ctx.fillStyle = 'rgb(163, 220, 239)';
    ctx.fillRect(xB + 120, 435, 110, 95); //720

    //Труба
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.moveTo(xB + 30, 530); //630
    ctx.lineTo(xB + 50, 530); //650
    ctx.lineTo(xB + 50, 400); //650
    ctx.lineTo(xB, 400); //600
    ctx.lineTo(xB, 425); //600
    ctx.lineTo(xB + 30, 425); //630
    ctx.fill();
    ctx.closePath();
    ctx.save();


    i++; //Счетчик

    if(i < 321) {
        catY -= 2;
        console.log(catY, i, 'Вверх');
    }

    if(i == 600) {
        i = 0;
        catY = 900;
        console.log(catY, i, 'Ровно');
    }

    if(i > 200) {
        catY += 2;
        console.log(catY, i, 'Вниз');
    }

    if(i > 200 && i < 230) {
        catY += 0;
        eyeX += 1.2;
    }

    if(i > 230 && i < 290) {
        catY += 0;
        eyeX -= 1;
    }

    if(i > 290 && i < 320) {
        catY += 0;
        eyeX += 1;
    }

    if(i == 320) {
        catY += 0;
        eyeX = 925;
    }


    //Сашка
    //Уши
    ctx.fillStyle = 'grey';
    ctx.beginPath();
    ctx.moveTo(1030, catY + 90); //Справа 610
    ctx.lineTo(1075, catY); //520
    ctx.lineTo(1140, catY + 180); //700
    ctx.fill();
    ctx.closePath();

    ctx.beginPath();
    ctx.moveTo(970, catY + 90); //610
    ctx.lineTo(925, catY); //520
    ctx.lineTo(860, catY + 180); //Справа 700
    ctx.fill();
    ctx.closePath();

    //Всё еще уши
    ctx.fillStyle = 'rgb(254, 197, 237)';
    ctx.beginPath();
    ctx.moveTo(880, catY + 180); //Справа 700
    ctx.lineTo(925, catY + 25); //545
    ctx.lineTo(960, catY + 90); //610
    ctx.fill();
    ctx.closePath();

    ctx.beginPath();
    ctx.moveTo(1050, catY + 90); //Справа 610
    ctx.lineTo(1075, catY + 25); //545
    ctx.lineTo(1130, catY + 180); //700
    ctx.fill();
    ctx.closePath();

    //Голова
    ctx.beginPath();
    drawCircle(1000, catY + 230, 150, 'grey'); //'rgb(241, 243, 207)' //750
    ctx.closePath();

    //Нос
    ctx.fillStyle = 'rgb(254, 197, 237)';
    ctx.beginPath();
    ctx.moveTo(985, catY + 215); //735
    ctx.lineTo(1000, catY + 230); //750
    ctx.lineTo(1015, catY + 215); //735
    ctx.fill();
    ctx.closePath();

    //Рот
    ctx.strokeStyle = 'black';
    ctx.lineWidth = '2';
    ctx.beginPath();
    ctx.moveTo(1000, catY + 230); //750
    ctx.lineTo(1000, catY + 250); //770
    ctx.stroke();
    ctx.closePath();

    ctx.setLineDash([0]);
    ctx.beginPath();
    ctx.moveTo(1000, catY + 250); //770
    ctx.quadraticCurveTo(970, catY + 300, 890, catY + 270); //820 790
    ctx.moveTo(1000, catY + 250); //770
    ctx.quadraticCurveTo(1030, catY + 300, 1110, catY + 270); //820 790
    ctx.stroke();
    ctx.closePath();


    //Усы
    //Лево
    ctx.strokeStyle = 'white';
    ctx.beginPath();
    ctx.moveTo(920, catY + 210); //730
    ctx.quadraticCurveTo(850, catY + 150, 750, catY + 180); //670 700
    ctx.moveTo(910, catY + 240); //760 
    ctx.quadraticCurveTo(850, catY + 210, 760, catY + 220); //730 740
    ctx.moveTo(920, catY + 260); //780
    ctx.quadraticCurveTo(850, catY + 250, 770, catY + 290); //770 790
    ctx.stroke();
    ctx.closePath();

    //Право
    ctx.beginPath();
    ctx.moveTo(1070, catY + 210); //+150 730
    ctx.quadraticCurveTo(1140, catY + 150, 1240, catY + 180); //670 700
    ctx.moveTo(1060, catY + 240); //760
    ctx.quadraticCurveTo(1120, catY + 210, 1210, catY + 220); //730 740
    ctx.moveTo(1070, catY + 260); //780
    ctx.quadraticCurveTo(1140, catY + 250, 1220, catY + 290); //770 790
    ctx.stroke();
    ctx.closePath();

    //Глаза
    //Левый глазs
    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.beginPath();
    ctx.arc(940, catY + 140, 50, 0.2 * Math.PI, 0.8 * Math.PI); //660
    ctx.arc(940, catY + 200, 50, 1.2 * Math.PI, 1.8 * Math.PI, false); //720
    ctx.fill();
    ctx.clip();

    //Зрачок
    ctx.fillStyle = 'black';
    ctx.beginPath()
    ctx.arc(eyeX, catY + 170, 30, 1.3 * Math.PI, 0.7 * Math.PI); //690(y) 925(x)
    ctx.arc(eyeX + 30, catY + 170, 30, 0.3 * Math.PI, 1.7 * Math.PI); //690(y) 955(x)
    ctx.fill();
    ctx.closePath();


    ctx.restore();
    ctx.save();

    ctx.fillStyle = 'rgb(255, 255, 255)';
    ctx.beginPath();
    ctx.arc(1060, catY + 140, 50, 0.2 * Math.PI, 0.8 * Math.PI); //660(y) 
    ctx.arc(1060, catY + 200, 50, 1.2 * Math.PI, 1.8 * Math.PI); //720(y) 
    ctx.fill();
    ctx.clip();

    //Зрачок
    ctx.fillStyle = 'black';
    //drawCircle(1055, 690, 20, 'black');
    ctx.beginPath()
    ctx.arc(eyeX + 120, catY + 170, 30, 1.3 * Math.PI, 0.7 * Math.PI); //690(y) 1045(x)
    ctx.arc(eyeX + 150, catY + 170, 30, 0.3 * Math.PI, 1.7 * Math.PI); //690(y) 1075(x)
    ctx.fill();
    ctx.closePath();

    ctx.restore();

}










