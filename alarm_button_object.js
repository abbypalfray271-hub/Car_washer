//报警按钮对象
//驱动器故障报警
var drives_fault_ob= {
       content:" 驱动器故障报警 ：点击指示按钮 'Driving :Fault' 查看详情!",
       name:".bFault_trig",//PLC中的变量名
       id:"#Fault_trig",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"驱动器故障清除!",
       logger_content1:"驱动器故障报警!",
       //value_old:false,

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_drives').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_drives','#alarm_content_drives', this.content);
                                                         };
                                        },


 } ;

//PLC状态机故障报警
var StateMachine_fault_ob= {
       content:" PLC状态机故障报警 ：点击指示按钮 'State Machine:Fault' 查看详情!",
       name:".bState_Machine",//PLC中的变量名
       id:"#StateMachine_warning",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"PLC状态机恢复正常!",
       logger_content1:"PLC状态机出现故障!",
       value_new:false,
       value_old:false,


       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {
                                       this.value_new = await eel.read_plc(this.name)();
                                    if (this.value_new == true){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_StateMachine').toast('show') ;
                                        stampTime();
                                         run_alert('#time_stamp_StateMachine','#alarm_content_StateMachine', this.content);
                                                        };
                                        },

};

//激光传感器掉线
var LaserSensor_Off_ob= {
       content:" 激光传感器掉线:点击指示按钮 'LaserSensor:Off' 查看详情!",
       name:".bFault_LaserSensor",//PLC中的变量名
       id:"#LaserSensor_state",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"激光传感器重新上线!",
       logger_content1:"激光传感器掉线!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_LaserSensor').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_LaserSensor','#alarm_content_LaserSensor', this.content);
                                                         };
                                        },


 } ;

//竖旋,横旋限位传感器故障
var LimitSensor_Trip_ob= {
       content:" 竖旋,横旋限位传感器故障：点击指示按钮 'LimitSensor:Fault' 查看详情!",
       name:".bLimTouch_Fault",//PLC中的变量名
       id:"#LimitSensor_Trip",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"竖旋,横旋限位传感器恢复!",
       logger_content1:"竖旋,横旋限位传感器故障!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_LimitSensor').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_LimitSensor','#alarm_content_LimitSensor', this.content);
                                                         };
                                        },


 } ;

//防撞车限位传感器触发
var LimitSwitch_Trip_ob= {
       content:" 防撞车限位传感器触发:急停！ ",
       name:".bLimTouch_Table",//PLC中的变量名
       id:"#limit",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"防撞车限位传感器恢复!",
       logger_content1:"防撞车限位传感器触发!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_LimitSwitch').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_LimitSwitch','#alarm_content_LimitSwitch', this.content);
                                                         };
                                        },


 } ;

//激光传感器扫描数据丢失
var scan_data_ob= {
       content:" 扫描数据丢失：请注意！",
       name:".bEmpty_Step2",//PLC中的变量名
       id:"#scan_data",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"激光传感器扫描数据恢复!",
       logger_content1:"激光传感器扫描数据丢失!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_scan_data').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_scan_data','#alarm_content_scan_data', this.content);
                                                         };
                                        },


 } ;

//激光传感器扫描数据错误
var scan_data_fault_ob= {
       content:" 扫描数据错误： 点击指示按钮 'Scan_Data: Fault' 查看详情!",
       name:".bWrong_Record",//PLC中的变量名
       id:"#scan_data_Fault",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"激光传感器扫描数据恢复!",
       logger_content1:"激光传感器扫描数据错误!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_scan_data_fault').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_scan_data_fault','#alarm_content_scan_data_fault', this.content);
                                                         };
                                        },


 } ;

//原始位置数据丢失
var initial_position_lost_ob= {
       content:" 原始位置数据丢失!",
       name:".bEmpty_Step1",//PLC中的变量名
       id:"#initial_position_lost",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"原始位置数据恢复!",
       logger_content1:"原始位置数据丢失!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                         position_data_ob.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_initial_position_lost').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_initial_position_lost','#alarm_content_initial_position_lost', this.content);
                                                         };
                                        },


 } ;

//防撞车倾角传感器触发
var Angle_Trip_ob= {
       content:" 防撞车倾角传感器触发:急停！ ",
       name:".bAlarm_Angle",//PLC中的变量名
       id:"#Angle_Trip",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"防撞车倾角传感器恢复!",
       logger_content1:"防撞车倾角传感器触发!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_Angle_Trip').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_Angle_Trip','#alarm_content_Angle_Trip', this.content);
                                                         };
                                        },


 } ;

 //水压报警
var WaterPressure_Fault_ob= {
       content:" 水压过低报警！ ",
       name:".bWaterPressure_Fault",//PLC中的变量名
       id:"#WaterPressure_Fault",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"水压恢复正常!",
       logger_content1:"水压过低!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_WaterPressure_Fault').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_WaterPressure_Fault','#alarm_content_WaterPressure_Fault', this.content);
                                                         };
                                        },


 } ;


 //气压报警
var AirPressure_Fault_ob= {
       content:" 气压过低报警！ ",
       name:".bAirPressure_Fault",//PLC中的变量名
       id:"#AirPressure_Fault",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       logger_content0:"气压恢复正常!",
       logger_content1:"气压过低!",

       value_new:false,
       value_old:false,

       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变化色

       read_value  :async function() {

                                    this.value_new = await eel.read_plc(this.name)();
                                    if( this.value_new == true ){
                                                        this.write_color1();
                                                           };
                                    if (this.value_new == false){
                                                         this.write_color0();
                                                           };
                                    }, //read:涂色+点击数置位
       alert_content: async function () {

                                    if( this.value_new == true ){
                                        $('#alert_alarm_AirPressure_Fault').toast('show') ;
                                        stampTime();
                                        run_alert('#time_stamp_AirPressure_Fault','#alarm_content_AirPressure_Fault', this.content);
                                                         };
                                        },


 } ;