from sympy import *

#exemplo1:
x, h = symbols('x h')
f = 3*x**2 + 4*x-5 #função original
print(limit((f.subs(x,x+h) -f)/h,h, 0))

#exercicio1
#A
x, h = symbols('x h')
f = 3*x+5
print(limit((f.subs(x,x+h) -f)/h,h, 0))

#B
x, h = symbols('x h')
f = x**2+4*x
print(limit((f.subs(x,x+h) -f)/h,h, 0))

#C
x, h = symbols('x h')
f = -2*x**2+6*x-3
print(limit((f.subs(x,x+h) -f)/h,h, 0))

#D
x, h = symbols('x h')
f = x**3 - 2*x**2+3*x
print(limit((f.subs(x,x+h) -f)/h,h, 0))

#E
x, h = symbols('x h')
f = Integer(8)
print(limit((f.subs(x,x+h) -f)/h,h, 0))


