  // event : 브라우저 특정상황 발생할때
        // on~
        // click, dblclick
        // mouseover, mouseout, mosemove
        // keypress, keydown, keyup
        // mousedown, mouseup
        // load : 페이지가 다그려진 후
        window.onload = function () {
            let menus = [
                '사과', '배', '바나나', '딸기', '수박', '망고', '키위', '포도', '오렌지'
            ]
           
            let html = '<ul>'  
            for (let i = 0; i  < menus.length; i++) {
                let item = menus[i];
                html    += '<li>'
                html    += '<a href="">' + item + '</a>'
                html    += '</li>'
            }
            html += '<ul>'
            const divEl = document.getElementById('output')
            divEl.innerHTML = html
        }