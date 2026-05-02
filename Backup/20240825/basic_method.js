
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

};
function checkTime(i){
	if (i<10){
		i="0" + i;
	}
	return i;       };

//弹出运行窗口,输出now_run
//run运行信息窗口初始化

function run_alert(){
              $(function(){$('#time_stamp1').text(now_time);
              $('#run_content').text(now_run) });

              };

function alert_showRun(){ $(function(){$('#alert_run').toast('show')})};
function alert_hideRun(){ $(function(){$('#alert_run').toast('hide')})};
function alertRun_onoff(){
                   if(now_run=='') { alert_hideRun()};
                   if(now_run !==''){alert_showRun()};
                     };

let alert_show_run = () => {
                        alertRun_onoff();
                        stampTime();
                        run_alert();

                     };


//检测：ADS通讯状态&PLC运行状态
async function read_plc_state() {
   state_plc = await eel.read_state()();
   if(state_plc==null||state_plc==undefined){ now_run = "ADS通讯Port未建立!"; } ;
   if(state_plc=="5,0"){now_run = "ADS通讯状态&PLC运行状态:正常"+ state_plc } ;
   alertRun_onoff();
   stampTime();
   run_alert();
      };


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

