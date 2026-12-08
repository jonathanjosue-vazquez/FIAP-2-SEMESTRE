from sympy import *
x = Symbol('x')

print(limit(1 / (x-2)**2, x, 2))


#ex1
print(limit((x+3) / (x-2)**2, x, 2))

#ex2
print(limit(-(x**2+4) / (x+1)**2, x, -1))

#ex3
print(limit((x**2-1) / (x-3)**2, x, 3))

#ex4
print(limit((x-5) / (x+2)**4, x, -2))

#ex5
print(limit(x**2+2 / (x-1)**2, x, 1 ))

print("----------------------------------------------")

#EXERCÍCIO 2
print("EXERCÍCIO 2")
print(limit(5/x, x, oo))

print(limit(3/x**2, x, -oo))

print(limit(2*x+1/x, x, oo))

print(limit(4*x-3/x, x, -oo))

print(limit(3*x**2-1/x**2+5, x, oo))