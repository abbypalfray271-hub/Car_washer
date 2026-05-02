
// 主菜单对象方法调用：

let count_manual=0;
let click_button_manual = () =>{ count_manual ++;
   if (count_manual==1) {
           {document.getElementById("open").style.visibility="visible"};
           {document.getElementById("close").style.visibility="visible"};
           {document.getElementById("machine_reset").style.visibility="visible"};
           {document.getElementById("manual_positioning").style.visibility="visible"};
           {document.getElementById("jog").style.visibility="visible"};
           {document.getElementById("manual_supplements").style.visibility="visible"};

           {manual_ob.write_value1()};
           {manual_ob.read_value()};
                    };
  if (count_manual==2) {
                             {count_manual =0};

                             {document.getElementById("auto").style.visibility="visible"};

                             {document.getElementById("washing").style.visibility="visible"};
                             {manual_ob.write_value2()};
                             {manual_ob.read_value()};
                      };
                         };

let count_auto=0;
let click_button_auto = () =>{ count_auto ++;
   if (count_auto==1) {

           {document.getElementById("open").style.visibility="hidden"};
           {document.getElementById("close").style.visibility="hidden"};
            {document.getElementById("machine_reset").style.visibility="hidden"};
            {document.getElementById("manual_positioning").style.visibility="hidden"};
            {document.getElementById("jog").style.visibility="hidden"};
            {document.getElementById("manual_supplements").style.visibility="hidden"};

           {auto_ob.write_value1()};
           {auto_ob.read_value()};
                    };
  if (count_auto==2) {
           {count_auto =0};
           {document.getElementById("open").style.visibility="visible"};
           {document.getElementById("close").style.visibility="visible"};
           {document.getElementById("machine_reset").style.visibility="visible"};
           {document.getElementById("manual_positioning").style.visibility="visible"};
           {document.getElementById("jog").style.visibility="visible"};
           {document.getElementById("manual_supplements").style.visibility="visible"};

           {auto_ob.write_value2()};
           {auto_ob.read_value()};
                      };
                         };

let count_Rob10_05=0 ;
let click_button_Rob10_05 = () =>{ count_Rob10_05 ++;
   if (count_Rob10_05==1) {
                               {Rob10_05_ob.write_value1()};
                               {Rob10_05_ob.read_value()};
                    };
  if (count_Rob10_05==2) {
                                {count_Rob10_05 =0};
                                {Rob10_05_ob.write_value2()};
                                {Rob10_05_ob.read_value()};
                      };

                     };

let count_Rob15_Table=0 ;
let click_button_Rob15_Table = () =>{ count_Rob15_Table ++;
   if (count_Rob15_Table==1) {
                               {Rob15_Table_ob.write_value1()};
                               {Rob15_Table_ob.read_value()};
                    };
  if (count_Rob15_Table==2) {
                                {count_Rob15_Table =0};
                                {Rob15_Table_ob.write_value2()};
                                {Rob15_Table_ob.read_value()};
                      };

                     };




let count_open=0;
let click_button_open = () =>{ count_open ++;
   if (count_open==1) {
            {document.getElementById("init_all").style.visibility="visible"};
                        {document.getElementById("init_all").innerHTML="开机：初始化......"};
                        {document.getElementById("init_all1").style.visibility="visible"};
                        {document.getElementById("close_all").innerHTML=" "};
                        {document.getElementById("close").style.visibility="hidden"};
                        {open_ob.write_value1()};
                        {open_ob.read_value()};
                        {update_open()};
                    };
  if (count_open==2) {
           {count_open =0};
           {document.getElementById("init_all").style.visibility="hidden"};

                        {document.getElementById("init_all1").style.visibility="hidden"};
                        {document.getElementById("close_all").innerHTML=" "};
                        {document.getElementById("close").style.visibility="visible"};
                        {open_ob.write_value2()};
                        {open_ob.read_value()};

                      };
                         };


let count_close=0;
let click_button_close = () =>{ count_close ++;
   if (count_close==1) {
             {document.getElementById("open").style.visibility="hidden"};
                            {document.getElementById("close_all").innerHTML="有序关机...... "};
                            {document.getElementById("init_all").innerHTML=" "};
                            {document.getElementById("close_all").style.visibility="visible"};
                            {document.getElementById("close_all1").style.visibility="visible"};
                            {close_ob.write_value1()};
                            {close_ob.read_value()};
                            {update_close()};

                    };
  if (count_close==2) {
           {count_close =0};
            {document.getElementById("open").style.visibility="visible"};
                            {document.getElementById("close_all").style.visibility="hidden"};
                            {document.getElementById("close_all1").style.visibility="hidden"};
                            {close_ob.write_value2()};
                            {close_ob.read_value()};


                      };
                         };



let count_ready=0 ;
let click_button_ready = () =>{ count_ready ++;
   if (count_ready==1) {
                              {ready_wash_ob.write_value1()};
                              {ready_wash_ob.read_value()};
                    };
  if (count_ready==2) {
                            {count_ready =0};
                            {ready_wash_ob.write_value2()};
                            {ready_wash_ob.read_value()};
                                    };
                     };

let count_wash=0 ;
let click_button_wash = () =>{ count_wash ++;
   if (count_wash==1) {

           {open_frame()};
           //{wash_ob.write_value1()};
           //{wash_ob.read_value()};



                    };
  if (count_wash==2) {


                            {time_all = 0;}

                            //{wash_ob.write_value2()};
                            //{wash_ob.read_value()};


                                    };
                     };

let count_emergency=0;
let click_button_emergency = () =>{ count_emergency ++;
   if (count_emergency==1) {
                               {emergency_ob.write_value1()};
                               {emergency_ob.read_value()};
                    };
  if (count_emergency==2) {
                                {count_emergency =0};
                                {emergency_ob.write_value2()};
                                {emergency_ob.read_value()};
                      };

                     };

function click_button_reset() {
                              {reset_ob.write_color1()};
                              {setTimeout(function(){reset_ob.write_color2()},500)};
                              {reset_ob.write_value1()};

                              };

function click_plc_run() {
                              {plc_run_ob.write_color1()};
                              {setTimeout(function(){plc_run_ob.write_color2()},500)};
                              {plc_run_ob.write_value1()};
                              {read_plc_state()};
                              };

let count_homes=0 ;
let click_button_homes = () =>{ count_homes ++;
   if (count_homes==1) {
                               {homes_ob.write_value1()};
                               {homes_ob.read_value()};
                    };
  if (count_homes==2) {
                                {count_homes =0};
                                {homes_ob.write_value2()};
                                {homes_ob.read_value()};
                      };

                     };

let count_pause=0 ;
let click_button_pause = () =>{ count_pause ++;
   if (count_pause==1) {
                              {pause_ob.write_value1()};
                              {pause_ob.read_value()};
                    };

  if (count_pause==2) {
                            {count_pause =0};
                            {pause_ob.write_value2()};
                            {pause_ob.read_value()};
                                    };
                     };

function click_step_cancel() {
                              {step_cancel_ob.write_color1()};
                              {setTimeout(function(){step_cancel_ob.write_color2()},500)};
                              {step_cancel_ob.write_value1()};

                              };


