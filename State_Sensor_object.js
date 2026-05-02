//激光传感器2状态
var Distance2_State_ob= {
       content:" 激光传感器2状态 ",
       name:".bFaut_Distance2",//PLC中的变量名
       id:"#Distance2_State",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};

//激光传感器3状态
var Distance3_State_ob= {
       content:" 激光传感器3状态 ",
       name:".bFaut_Distance3",//PLC中的变量名
       id:"#Distance3_State",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};

//激光传感器4状态
var Distance4_State_ob= {
       content:" 激光传感器4状态 ",
       name:".bFaut_Distance4",//PLC中的变量名
       id:"#Distance4_State",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};

//激光传感器5状态
var Distance5_State_ob= {
       content:" 激光传感器5状态 ",
       name:".bFaut_Distance5",//PLC中的变量名
       id:"#Distance5_State",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};

//激光传感器6状态
var Distance6_State_ob= {
       content:" 激光传感器6状态 ",
       name:".bFaut_Distance6",//PLC中的变量名
       id:"#Distance6_State",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};

//竖旋限位传感器状态
var LimTouch_V_Fault_ob= {
       content:" 竖旋限位传感器状态 ",
       name:".bLimTouch_V_Fault",//PLC中的变量名
       id:"#LimTouch_V_Fault",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};

//横旋限位传感器状态
var LimTouch_H_Fault_ob= {
       content:" 横旋限位传感器状态 ",
       name:".bLimTouch_H_Fault",//PLC中的变量名
       id:"#LimTouch_H_Fault",//html中的id标签

       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色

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
                                    }, //read:涂色

};