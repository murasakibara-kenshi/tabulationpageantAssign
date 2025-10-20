function Save() {
    let advocacy1 = parseFloat(document.getElementById('advocacy1').value);
    let gown1= parseFloat(document.getElementById('gown1').value);
    let talent1 = parseFloat(document.getElementById('talent1').value);
    let question1 = parseFloat(document.getElementById('question1').value);

    let total1 =(advocacy1 * 0.25) + (gown1 * 0.20) + (talent1 * 0.25) + (question1 * 0.30); 
    alert("This is the average for contestant no. 1: " + total1)

    let advocacy2 = parseFloat(document.getElementById('advocacy2').value);
    let gown2= parseFloat(document.getElementById('gown2').value);
    let talent2 = parseFloat(document.getElementById('talent2').value);
    let question2 = parseFloat(document.getElementById('question2').value);

    let total2 =(advocacy2 * 0.25) + (gown2 * 0.20) + (talent2 * 0.25) + (question2 * 0.30); 
    alert("This is the average for contestant no. 2: " + total2)

    let advocacy3 = parseFloat(document.getElementById('advocacy3').value);
    let gown3= parseFloat(document.getElementById('gown3').value);
    let talent3 = parseFloat(document.getElementById('talent3').value);
    let question3 = parseFloat(document.getElementById('question3').value);

    let total3 =(advocacy3 * 0.25) + (gown3 * 0.20) + (talent3 * 0.25) + (question3 * 0.30); 
    alert("This is the average for contestant no. 3: " + total3)

    let advocacy4 = parseFloat(document.getElementById('advocacy4').value);
    let gown4= parseFloat(document.getElementById('gown4').value);
    let talent4 = parseFloat(document.getElementById('talent4').value);
    let question4 = parseFloat(document.getElementById('question4').value);

    let total4 =(advocacy4 * 0.25) + (gown4 * 0.20) + (talent4 * 0.25) + (question4 * 0.30); 
    alert("This is the average for contestant no. 4: " + total4)


    let rankingText = "Ranking:\n";

  if (total1 >= total2 && total1 >= total3 && total1 >= total4) {
    rankingText += "1st: Contestant 1\n";
    if (total2 >= total3 && total2 >= total4) {
      rankingText += "2nd: Contestant 2\n";
      if (total3 >= total4) {
        rankingText += "3rd: Contestant 3\n4th: Contestant 4";
      } else {
        rankingText += "3rd: Contestant 4\n4th: Contestant 3";
      }
    } else if (total3 >= total2 && total3 >= total4) {
      rankingText += "2nd: Contestant 3\n";
      if (total2 >= total4) {
        rankingText += "3rd: Contestant 2\n4th: Contestant 4";
      } else {
        rankingText += "3rd: Contestant 4\n4th: Contestant 2";
      }
    } else {
        rankingText += "2nd: Contestant 4\n";
        if (total2 >= total3) {
          rankingText += "3rd: Contestant 2\n4th: Contestant 3";
        } else {
          rankingText += "3rd: Contestant 3\n4th: Contestant 2";
        }
      }
  } else if (total2 >= total1 && total2 >= total3 && total2 >= total4) {
    rankingText += "1st: Contestant 2\n";
    if (total1 >= total3 && total1 >= total4) {
      rankingText += "2nd: Contestant 1\n";
      if (total3 >= total4) {
        rankingText += "3rd: Contestant 3\n4th: Contestant 4";
      } else {
        rankingText += "3rd: Contestant 4\n4th: Contestant 3";
      }
    } else if (total3 >= total1 && total3 >= total4) {
      rankingText += "2nd: Contestant 3\n";
      if (total1 >= total4) {
        rankingText += "3rd: Contestant 1\n4th: Contestant 4";
      } else {
        rankingText += "3rd: Contestant 4\n4th: Contestant 1";
      }
    } else {
        rankingText += "2nd: Contestant 4\n";
        if (total1 >= total3) {
          rankingText += "3rd: Contestant 1\n4th: Contestant 3";
        } else {
          rankingText += "3rd: Contestant 3\n4th: Contestant 1";
        }
      }
  } else if (total3 >= total1 && total3 >= total2 && total3 >= total4){
    rankingText += "1st: Contestant 3\n";
    if (total1 >= total2 && total1 >= total4) {
      rankingText += "2nd: Contestant 1\n";
      if (total2 >= total4) {
        rankingText += "3rd: Contestant 2\n4th: Contestant 4";
      } else {
        rankingText += "3rd: Contestant 4\n4th: Contestant 2";
      }
    } else if (total2 >= total1 && total2 >= total4) {
      rankingText += "2nd: Contestant 2\n";
      if (total1 >= total4) {
        rankingText += "3rd: Contestant 1\n4th: Contestant 4";
      } else {
        rankingText += "3rd: Contestant 4\n4th: Contestant 1";
      }
    } else {
        rankingText += "2nd: Contestant 4\n";
        if (total1 >= total2) {
          rankingText += "3rd: Contestant 1\n4th: Contestant 2";
        } else {
          rankingText += "3rd: Contestant 2\n4th: Contestant 1";
        }
      }
  } else {
    rankingText += "1st: Contestant 4\n";
    if (total1 >= total2 && total1 >= total3) {
      rankingText += "2nd: Contestant 1\n";
      if (total2 >= total3) {
        rankingText += "3rd: Contestant 2\n4th: Contestant 3";
      } else {
        rankingText += "3rd: Contestant 3\n4th: Contestant 2";
      }
    } else if (total2 >= total1 && total2 >= total3) {
      rankingText += "2nd: Contestant 2\n";
      if (total1 >= total3) {
        rankingText += "3rd: Contestant 1\n4th: Contestant 3";
      } else {
        rankingText += "3rd: Contestant 3\n4th: Contestant 1";
      }
    } else {
        rankingText += "2nd: Contestant 3\n";
        if (total1 >= total2) {
          rankingText += "3rd: Contestant 1\n4th: Contestant 2";
        } else {
          rankingText += "3rd: Contestant 2\n4th: Contestant 1";
        }
      }
  }
  alert(rankingText);
}