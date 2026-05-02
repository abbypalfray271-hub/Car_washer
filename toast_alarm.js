



//上车:提示
async function alarm_drives_fault() {

                                 let state_drives = await eel.read_plc(drives_fault_ob.name)();
                                    if(state_drives==1)
                                    {

                                            $('#alert_alarm_drives').toast('show') ;
                                            stampTime();
                                            run_alert('#time_stamp_drives','#alarm_content_drives', drives_fault_ob.content);


                                    };



 } ;

