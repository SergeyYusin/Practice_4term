from django.shortcuts import render, redirect
from .models import UserName
from .forms import NameForm


def index(request):
    names = []
    greeting_message = ""

    if request.method == 'POST':
        form = NameForm(request.POST)
        if form.is_valid():
            name = form.cleaned_data['name'].strip()
            if name:
                UserName.objects.create(name=name)
                greeting_message = f"Привет, {name}!"
                return redirect('greeting:index')
    else:
        form = NameForm()

    names = UserName.objects.all()[:50]

    context = {
        'form': form,
        'greeting_message': greeting_message,
        'names': names,
    }
    return render(request, 'greeting/index.html', context)
