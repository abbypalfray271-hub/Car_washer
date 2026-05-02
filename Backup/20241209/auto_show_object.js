//"洗车流程动态显示"对象:
var step1_ob= {
   content:"Step1:测量车体数据",
   name_in:".bstep1_man",//PLC中的Bool变量名
   name:".bstep1",//PLC中的Bool变量名
   id:"#step1",//操作按钮的id标签
   color1:"#00FF00",//绿色
   color0:"#FFFFFF",//原色:白色


    color:function(){
                value = $(this.id).css("background-color");
                return value
                },
    write_value:function() { eel.write_plc(this.name_in, 1) },

    write_color0:function()
        {$(this.id).css("background-color",this.color0)},//原始色
    write_color1:function()
        {$(this.id).css("background-color",this.color1)},//变化色

    read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){

                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色+点击数置位
    click_down : function()
                      {
                                 this.write_value();


                      }  ,  //点击后:必求反馈

    click_up : function()
                      {

                                 this.read_value();

                      }  ,  //点击后:必求反馈


   };

var step2_ob= {
   content:"Step2:高压水冲泥",
   name_in:".bstep2_man",//PLC中的Bool变量名
   name:".bstep2",//PLC中的Bool变量名
   id:"#step2",//操作按钮的id标签
   color1:"#00FF00",//绿色
   color0:"#FFFFFF",//原色:白色

    color:function(){
                value = $(this.id).css("background-color");
                return value
                },

    write_value:function() { eel.write_plc(this.name_in, 1) },

    write_color0:function()
        {$(this.id).css("background-color",this.color0)},//原始色
    write_color1:function()
        {$(this.id).css("background-color",this.color1)},//变化色

    read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色+点击数置位
   click_down : function()
                      {
                                 this.write_value();


                      }  ,  //点击后:必求反馈

    click_up : function()
                      {

                                 this.read_value();

                      }  ,  //点击后:必求反馈





   };
var step3_ob= {
   content:"Step3:喷洒泡沫",
   name_in:".bstep3_man",//PLC中的Bool变量名
   name:".bstep3",//PLC中的Bool变量名
   id:"#step3",//操作按钮的id标签
   color1:"#00FF00",//绿色
   color0:"#FFFFFF",//原色:白色


    color:function(){
                value = $(this.id).css("background-color");
                return value
                },
    write_value:function() { eel.write_plc(this.name_in, 1) },

    write_color0:function()
        {$(this.id).css("background-color",this.color0)},//原始色
    write_color1:function()
        {$(this.id).css("background-color",this.color1)},//变化色

    read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色+点击数置位
    click_down : function()
                      {
                                 this.write_value();

                      }  ,  //点击后:必求反馈

    click_up : function()
                      {

                                 this.read_value();

                      }  ,  //点击后:必求反馈





   };

var step4_ob= {
   content:"Step4:高压水洗",
   name_in:".bstep4_man",//PLC中的Bool变量名
   name:".bstep4",//PLC中的Bool变量名
   id:"#step4",//操作按钮的id标签
   color1:"#00FF00",//绿色
   color0:"#FFFFFF",//原色:白色


    color:function(){
                value = $(this.id).css("background-color");
                return value
                },
    write_value:function() { eel.write_plc(this.name_in, 1) },

    write_color0:function()
        {$(this.id).css("background-color",this.color0)},//原始色
    write_color1:function()
        {$(this.id).css("background-color",this.color1)},//变化色

    read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色+点击数置位
    click_down : function()
                      {
                                 this.write_value();

                      }  ,  //点击后:必求反馈

    click_up : function()
                      {

                                 this.read_value();

                      }  ,  //点击后:必求反馈





   };

var step5_ob= {
   content:"Step5:风干消毒",
   name_in:".bstep5_man",//PLC中的Bool变量名
   name:".bstep5",//PLC中的Bool变量名
   id:"#step5",//操作按钮的id标签
   color1:"#00FF00",//绿色
   color0:"#FFFFFF",//原色:白色


    color:function(){
                value = $(this.id).css("background-color");
                return value
                },
    write_value:function() { eel.write_plc(this.name_in, 1) },

    write_color0:function()
        {$(this.id).css("background-color",this.color0)},//原始色
    write_color1:function()
        {$(this.id).css("background-color",this.color1)},//变化色

    read_value  :async function() {
                                    let value = await eel.read_plc(this.name)();
                                    if (value == true){
                                                        this.write_color1();

                                                           };
                                    if (value == false){
                                                         this.write_color0();


                                                           };
                                    }, //read:涂色+点击数置位
    click_down : function()
                      {
                                 this.write_value();


                      }  ,  //点击后:必求反馈

    click_up : function()
                      {

                                 this.read_value();

                      }  ,  //点击后:必求反馈





   };



