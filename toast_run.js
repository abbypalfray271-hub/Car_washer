



//检测：ADS通讯状态&PLC运行状态

async function read_plc_state() {
                                    $('#alert_run_plc').toast('show') ;

                                  state_plc = await eel.read_state()();
                                    if(state_plc=="6,1"){text_plc = "ADS:Idle &  PLC:Stopped => state:"+ state_plc } ;
                                    if(state_plc==null||state_plc==undefined){ text_plc = "ADS Connection:Invalid "; } ;
                                    if(state_plc=="5,0"){text_plc = "ADS:Ok & PLC:Running => state:"+ state_plc } ;

                                  stampTime();
                                  run_alert('#time_stamp_plc','#run_content_plc',text_plc);
      };

//上车:提示
var read_run_in_car_ob= {
       content:"准备程序完成,请驶入待洗车辆!",
       content2:"待洗车辆已驶入!",
       name:".bIn_Car",//PLC中的变量名


       logger_content0:"待洗车辆已驶入!",
       logger_content1:"准备程序完成,请驶入待洗车辆!",


       value_new:false,
       value_old:false,



       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();

                                    },
       alert_content: function () {
                                         if(this.value_old==false && this.value_new==true)

                                                {
                                                    $('#alert_run_in_car').toast('show') ;
                                                    stampTime();
                                                    run_alert('#time_stamp_in_car','#run_content_in_car', this.content);
                                                    this.value_old=this.value_new;

                                                    };
                                         /*
                                         if(this.value_old==true && this.value_new==false )

                                                {
                                                    $('#alert_run_in_car_finish').toast('show') ;
                                                    stampTime();
                                                    run_alert('#time_stamp_in_car_finish','#run_content_in_car_finish', this.content2);
                                                    this.value_old=this.value_new;
                                                    };
                                            */
                                        },


 } ;

//下车:提示
var read_run_out_car_ob= {
       content:"出车程序完成,请驶出车辆!",
       content2:"车辆已驶出!",
       name:".bOff_Car_Done",//PLC中的变量名


       logger_content0:"车辆已驶出!",
       logger_content1:"出车程序完成,请驶出车辆!",


       value_new:false,
       value_old:false,



       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();

                                    },
       alert_content:  function () {

                                        if(this.value_old==false && this.value_new==true)

                                            {
                                                $('#alert_run_out_car').toast('show') ;
                                                stampTime();
                                                run_alert('#time_stamp_out_car','#run_content_out_car', this.content);
                                                this.value_old=this.value_new;

                                                };
                                        /*
                                        if(this.value_old==true && this.value_new==false )

                                            {
                                                $('#alert_run_out_car_finish').toast('show') ;
                                                stampTime();
                                                run_alert('#time_stamp_out_car_finish','#run_content_out_car_finish', this.content2);
                                                this.value_old=this.value_new;
                                                };
                                        */
                                        },


 } ;

//扫描数据:开始
var Record_Data_ob= {
       content:"激光传感器扫描数据开始!",
       content2:"激光传感器扫描数据完成!",
       name:".bRecord_Data",//PLC中的变量名


       logger_content0:"激光传感器扫描数据完成!",
       logger_content1:"激光传感器扫描数据开始!",


       value_new:false,
       value_old:false,



       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();

                                    },
       alert_content: function () {


                                        if(this.value_old==false && this.value_new==true)

                                            {
                                                $('#alert_Record_Data').toast('show') ;
                                                stampTime();
                                                run_alert('#time_stamp_Record_Data','#run_content_Record_Data', this.content);
                                                 this.value_old=this.value_new;

                                                };
                                        if(this.value_old==true && this.value_new==false )

                                            {
                                                $('#alert_Record_Data_finish').toast('show') ;
                                                stampTime();
                                                run_alert('#time_stamp_Record_Data_finish','#run_content_Record_Data_finish', this.content2);
                                                this.value_old=this.value_new;
                                                };
                                        },

 } ;







/*
async function read_run_in_car() {

                                 let state_in_car = await eel.read_plc(".bIn_Car")();
                                    if(state_in_car==1)
                                    {
                                        $('#alert_run_in_car').toast('show') ;
                                        text_in_car = "准备程序完成,请驶入待洗车辆!";
                                         stampTime();
                                         run_alert('#time_stamp_in_car','#run_content_in_car',text_in_car);


                                    };



 } ;
 //下车:提示
async function read_run_out_car() {

                                 let state_out_car = await eel.read_plc(".bOff_Car_Done")();
                                    if(state_out_car==1)
                                    {
                                        $('#alert_run_out_car').toast('show') ;
                                        text_out_car = "出车程序完成,请驶出车辆!";
                                        stampTime();
                                         run_alert('#time_stamp_out_car','#run_content_out_car',text_out_car);

                                    };




 } ;

//扫描数据:提示
async function Record_Data() {

                                 let state_Record_Data = await eel.read_plc(".bRecord_Data")();
                                    if(state_Record_Data==1)
                                    {
                                        $('#alert_Record_Data').toast('show') ;
                                        text_out_car = "激光传感器扫描数据开始";
                                        stampTime();
                                         run_alert('#time_stamp_Record_Data','#run_content_Record_Data',text_Record_Data);

                                    };




 } ;


 */