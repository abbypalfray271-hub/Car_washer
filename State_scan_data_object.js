
//激光传感器3扫描数据状态
var Wrong_Record_03_ob= {
       content:" 激光传感器3扫描数据状态 ",
       name:".bWrong_Record_03",//PLC中的变量名
       id:"#Wrong_Record_03",//html中的id标签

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

//激光传感器4扫描数据状态
var Wrong_Record_04_ob= {
       content:" 激光传感器4扫描数据状态 ",
       name:".bWrong_Record_04",//PLC中的变量名
       id:"#Wrong_Record_04",//html中的id标签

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

//激光传感器5扫描数据状态
var Wrong_Record_05_ob= {
       content:" 激光传感器5扫描数据状态 ",
       name:".bWrong_Record_05",//PLC中的变量名
       id:"#Wrong_Record_05",//html中的id标签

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

//激光传感器6扫描数据状态
var Wrong_Record_06_ob= {
       content:" 激光传感器6扫描数据状态 ",
       name:".bWrong_Record_06",//PLC中的变量名
       id:"#Wrong_Record_06",//html中的id标签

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


//轮胎区扫描数据状态
var Wrong_Record_Tire_ob= {
       content:" 轮胎区扫描数据状态 ",
       name:".bWrong_Record_Tire",//PLC中的变量名
       id:"#Wrong_Record_Tire",//html中的id标签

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

//Rob02角度数据状态
var Wrong_Deg_Rob02_ob= {
       content:" Rob02角度数据状态 ",
       name:".bWrong_Deg_Rob02",//PLC中的变量名
       id:"#Wrong_Deg_Rob02",//html中的id标签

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

//Robot05自动运行数据状态
var WrongData_Robot05_P1_ob= {
       content:" Robot05自动运行数据状态 ",
       name:".bWrongData_Robot05_P1",//PLC中的变量名
       id:"#WrongData_Robot05_P1",//html中的id标签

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

//Robot10自动运行数据状态
var WrongData_Robot10_P_ob= {
       content:" Robot10自动运行数据状态 ",
       name:".bWrongData_Robot10_P",//PLC中的变量名
       id:"#WrongData_Robot10_P",//html中的id标签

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
