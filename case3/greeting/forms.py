from django import forms


class NameForm(forms.Form):

    name = forms.CharField(
        max_length=100,
        label="Введите ваше имя:",
        widget=forms.TextInput(attrs={
            'class': 'form-input',
            'placeholder': 'Ваше имя',
        })
    )

    def clean_name(self):
        name = self.cleaned_data.get('name', '').strip()

        if not name:
            raise forms.ValidationError("Поле не должно быть пустым.")

        if name.isdigit():
            raise forms.ValidationError("Введите имя, а не цифры.")

        if name.replace(' ', '').isnumeric():
            raise forms.ValidationError("Имя не может состоять только из цифр.")

        return name
