
//获得时间戳：当前时间now_time

function stampTime(){
	var now = new Date();
	var y = now.getFullYear();
    var mon = now.getMonth()+1;
    var d = now.getDate();
    var h = now.getHours();
    var m = now.getMinutes();
    var s = now.getSeconds();
	mon=checkTime(mon);// 在小于10的数字前加一个‘0’
	d=checkTime(d);// 在小于10的数字前加一个‘0’
	h=checkTime(h);// 在小于10的数字前加一个‘0’
	m=checkTime(m);// 在小于10的数字前加一个‘0’
	s=checkTime(s);// 在小于10的数字前加一个‘0’
	now_time = y+"-"+mon+"-"+d+"日"+"/"+h+":"+m+":"+s+"秒";

  return now_time;
};
function checkTime(i){
	if (i<10){
		i="0" + i;
	}
	return i;       };


//导入,清空toast内容
let load_alert = () =>{ $('#toast_up').load("./toast_alarm_run.html ") ;} ;

let empty_alert = () => { $('#toast_up').empty() } ;


//在对应ID运行alert:
let run_alert = (time,content,now_run) =>{
              $(function(){$( time ).text(now_time);
              $(content).text(now_run) });
              };


//alarm报警：

let  alarm_alert = (time,content,now_alarm) => {
                        $(function(){$(time).text(now_time);
                        $(content).text(now_alarm) })
                      };//输出报警窗口:时间戳+内容

//洗车总时间进度条：

let time_all;
function open_frame() {
        time_all = 360 ;
        let open = setInterval(frame, 1000);
        let elem = document.getElementById("myBar");

        function frame(){

     if ( time_all >0 ){
        time_all --;
        elem.style.width = time_all/36 *10 + '%';
        elem.innerHTML = time_all *1  + 's' ;

                      };
     if ( time_all <=0 ) { clearInterval(open)};
                  };

};




