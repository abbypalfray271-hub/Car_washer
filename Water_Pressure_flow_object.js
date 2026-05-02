// 读一次 水压、流量计值
var Water_Pressure_flow_ob= {
       content:"读一次 水压、流量计值",
       name:".bFlow_Sum",//PLC中的变量名
       id:"#Pressure_flow_Water",//html中的id标签
       color1:"#FF0000",//红色
       color0:"#FFFFFF",//原色:白色
       write_color0:function()
            {$(this.id).css("background-color",this.color0)},//原始色
       write_color1:function()
            {$(this.id).css("background-color",this.color1)},//变
       write_value1:function() { eel.write_plc(this.name, 1) },
       write_value0:function() { eel.write_plc(this.name, 0) },
        click_button_down : function()
                      {
                              this.write_color1();
                              this.write_value1();

                      }  ,
        click_button_up : function()
                      {
                            this.write_color0();
                            this.write_value0();
                            Flow_SumValue_ob.read_value();
                            Flow_SumValue_Increase_ob.read_value();
                            Flow_CurrentValue_ob.read_value();
                            Water_Pressure_ob.read_value();
                            Air_Pressure_ob.read_value();
                      }  ,

  };

// 总累计流量
var Flow_SumValue_ob= {
       content:"总累计流量 单位 m³",
       name:".wFlow_SumValue",//PLC中的变量名
       id:"#Flow_SumValue",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

// (本次测量)总流量增加: m³
var Flow_SumValue_Increase_ob= {
       content:"(本次测量)总流量增加 单位: m³",
       name:".wFlow_SumValue_Increase",//PLC中的变量名
       id:"#Flow_SumValue_Increase",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};

// 瞬时流量: m³
var Flow_CurrentValue_ob= {
       content:"瞬时流量 单位: m³",
       name:".wFlow_CurrentValue",//PLC中的变量名
       id:"#Flow_CurrentValue",//html中的id标签

       read_value :async function() {   let value = await eel.read_plc(this.name)();
                                        $(this.id).text(value.toPrecision(4)) },
};


//高压水当前压力
var Water_Pressure_ob= {
       content:"高压水当前压力",
       name:".Pressure",//PLC中的变量名
       id:"#Water_Pressure",//html中的id标签
       id2:"#Water_Pressure2",//html中的id标签


       read_value :async function() {   let value = await eel.read_plc(this.name)();

                                         $(this.id).text(value.toPrecision(4));
                                         $(this.id2).text(value.toPrecision(4))

                                        }


};


//当前气压
var Air_Pressure_ob= {
       content:"当前气压值",
       name:".AirPressure",//PLC中的变量名
       id:"#Air_Pressure",//html中的id标签



       read_value :async function() {   let value = await eel.read_plc(this.name)();

                                         $(this.id).text(value.toPrecision(4));


                                        }


};