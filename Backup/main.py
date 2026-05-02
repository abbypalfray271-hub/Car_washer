#!/usr/bin/python3.9

import eel

import pyads

import json

__version__ = '2.0.0'
# connect to plc and open connection
# route is added automatically to client on Linux, on Windows use the TwinCAT router
# 通讯基本参数固化
ams_id_plc = '5.59.43.40.1.1'
ams_port_plc = 801
ip_address_plc = '192.168.3.8'

ams_id_computer = '192.168.31.153.1.1'
ip_address_computer = '192.168.31.153.1'

# Connection对象实例化
plc = pyads.Connection(ams_id_plc, ams_port_plc, ip_address_plc)
# 打开通讯Port
plc.open()


# Expose this function to Javascript:读取ADS通讯状态，PLC设备状态


@eel.expose
def read_state():
    return plc.read_state()


d = read_state()
print(d)

# Expose this function to Javascript:改写ADS通讯状态，PLC设备状态

buf = 1000000


@eel.expose
def write_state(ads_state_in, device_state_in):
    plc.write_control(ads_state=ads_state_in, device_state=device_state_in,
                      data=buf, plc_datatype=pyads.PLCTYPE_DINT)
    return


# 读取配方表文件：


def read_curve_file():
    file_open_recipe = open("curve_recipe", "r")
    curve_json = file_open_recipe.read()
    curve = json.loads(curve_json)
    file_open_recipe.close()
    return curve


# 读取设备变量表文件：

def read_symbol_file():
    file_open_plc = open("plc_symbol", "r")
    symbol_dic_json = file_open_plc.read()
    symbol = json.loads(symbol_dic_json)
    file_open_plc.close()
    return symbol


# 建立变量update链接，
# Key：PLC变量；Value:symbol_plc实例对象


def symbol_plc(name_link):
    linking = plc.get_symbol(name=name_link, auto_update=True)
    return linking


# read the plc symbol and expose to Javascript


@eel.expose
def read_plc(name_r):
    rd = symbol_dic[name_r].value
    return rd


# read the curve symbol and expose to Javascript


@eel.expose
def read_curve(name_r):
    rd = curve_dic[name_r]
    return rd


# write the plc value to symbol sheet and expose to Javascript


@eel.expose
def write_plc(name_w, value_w):
    symbol_dic[name_w].write(value_w)
    return

# print(symbol_dic)
#  配方值写入文件：expose to js


@eel.expose
def write_file_recipe():
    for y in curve_dic:
        for x in symbol_dic:
            if x == y:
                curve_dic[y] = symbol_dic[x].value

    file_write_recipe = open("curve_recipe", "w")
    file_write_recipe.write(json.dumps(curve_dic))
    file_write_recipe.close()
    return


# 读入变量表文件：
symbol_dic = read_symbol_file()
# print(symbol_dic)

# 读入配方表文件
curve_dic = read_curve_file()
# print(curve_dic)

# 建立变量链接：
for i in symbol_dic:
    symbol_dic[i] = symbol_plc(i)

# print(symbol_dic)

# for i in symbol_dic:
#   print(i)
#   print(symbol_dic[i].value)

# 获取所有变量
# all = plc.get_all_symbols()
# print(all)

# web初始化
eel.init('.')
eel.start('main.html', port=0)

# 关闭ADS通讯：
# plc.close()
