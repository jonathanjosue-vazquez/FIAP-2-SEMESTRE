def enviar_email(destinatario, assunto: str = 'Sem assunto', corpo: str = ''):
    """Enviar um email"""
    print(f" {destinatario}")
    print(f"Assunto: {assunto}")
    print(f"Corpo: {corpo}")


destinatario = input("Digite o nome do destinatario: ")
assunto = input("Digite o nome do assunto: ")
corpo = input("Digite o nome do corpo: ")
print("Email enviado com sucesso!")
