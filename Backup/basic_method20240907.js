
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


//建立PLC变量动态更新对象PLC_symbol_update :


 let data;
 let PLC_symbol_update={".bOperation_Man":false,
   ".bOperation_Auto":false} ;


// 读入PLC变量表:
/*
new Promise(function (resolve, reject) {
    var a = 0;
    var b = 1;
    if (b == 0) reject("Divide zero");
    else resolve(a / b);
}).then(function (value) {
    console.log("a / b = " + value);
}).catch(function (err) {
    console.log(err);
}).finally(function () {
    console.log("End");
});


const promise = new Promise((resolve, reject) => {
  // 异步操作
  setTimeout(() => {
    if (Math.random() < 0.5) {
      resolve('success');
    } else {
      reject('error');
    }
  }, 1000);
});

promise.then(result => {
  console.log(result);
}).catch(error => {
  console.log(error);
});







*/



 let load_data =( ) =>{     $.ajax({
                            url: "./plc_symbol.json",
                           type: "GET",
                            dataType: "json",
                           success:
                                   function (data) {copyData(data)
                                       /* PLC_symbol_update = data;
                                        x=PLC_symbol_update[".bAllStop"];
                                        document.write(x)
                                        */ }
                                 });
                     };
  let copyData =(data) => {

                         // alert(PLC_symbol_update);
                          // alert(PLC_symbol_update[".wFlow_CurrentValue"]);
                          PLC_symbol_update = data;
                          alert(PLC_symbol_update[".wFlow_CurrentValue"]);
                         // x=PLC_symbol_update[".bAllStop"];
                         // document.write(x)

                      }



   async function read_plc_value() {
                                   // alert(PLC_symbol_update[".bOperation_Man"])
                                 x =await eel.read_plc(".bOperation_Man")();
                                  alert(x)  ;

                                  }

 //Objet通用方法:

   let ob;
   var  value_read;

   async function read_ob_value(ob) {
                               value_read = await eel.read_plc(ob.name)();
                               alert(value_read)
                                  }



   let write_ob_value = (ob ) =>{   alert(value_read);

                                    if(value_read=='false'){eel.write_plc(ob.name), 'true'};
                                    if(value_read=='true'){eel.write_plc(ob.name),'false' }

                               }

   let write_ob_color0 = (ob ) =>{
                                     $(ob.id).style.backgroundColor=ob.color0;

                                    }
    let write_ob_color1 = (ob ) =>{
                                     $(ob.id).style.backgroundColor=ob.color1;

                                    }




  let copyData1 =(data) => {

                          //alert(PLC_symbol_update[".wFlow_CurrentValue"]);





                            alert(PLC_symbol_update[".bOperation_Man"])

                      }


//PLC 变量表状态Update:100ms
   async function   read_PLC_symbol ()  {PLC_symbol_update[".bOperation_Man"]= await eel.read_plc(".bOperation_Man")()
                                          //  for (x in PLC_symbol_update)
                                              //     { PLC_symbol_update[x]= await eel.read_plc(x)() }

                                         };




   let PLC_symbol_update100 =() =>  setInterval( () =>{

                                    read_PLC_symbol();

                                         },100);



//导入,清空toast内容
//async function load_alert(){ await $('#toast_up').load("./toast_alarm_run.html  #alert_run") } ;
let load_alert = () =>{ $('#toast_up').load("./toast_alarm_run.html  #alert_run") } ;
let empty_alert = () => { $('#toast_up').empty() } ;

//在对应ID运行alert:
let run_alert = () =>{
              $(function(){$( '#time_stamp' ).text(now_time);
              $('#run_content').text(now_run) });
              };

//run运行信息窗口初始化:显示//隐藏
//function alert_hideall(){ $(function(){$('toast show').toast('hide')})};

//let alert_showRun = () => { $(function(){$('#alert_run').toast('show')})};
//let  alert_hideRun = () => { $(function(){$('#alert_run').toast('hide')})};

/*
let run_alert_show = () => {
                        alertRun_onoff();
                        stampTime();
                        run_alert();
                     };
*/

//alarm报警：

function alarm_alert(){
                        $(function(){$('#time_stamp').text(now_time);
                        $('#alarm_content').text(now_alarm) })
                      };//输出报警窗口:时间戳+内容

function alert_showAlarm(){ $(function(){$('#alert_alarm').toast('show')})};//显示窗口
function alert_hideAlarm(){ $(function(){$('#alert_alarm').toast('hide')})};//隐藏窗口
function alert_Alarm_onoff(){
                            if(now_alarm==''){ alert_hideAlarm()};
                            if(now_alarm !==''){alert_showAlarm()};

                             };//选择：显示窗口or隐藏窗口


let alarm_alert_show = () => {
                        alert_Alarm_onoff();
                        stampTime();
                        alarm_alert();

                     };



//检测：ADS通讯状态&PLC运行状态



async function read_plc_state() {

                                  state_plc = await eel.read_state()();

                                    if(state_plc==null||state_plc==undefined){ now_run = "ADS:Invalid  //  PLC:Stopped"; } ;
                                    if(state_plc=="5,0"){now_run = "ADS & PLC_Run : Ok ;  state:"+ state_plc } ;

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

