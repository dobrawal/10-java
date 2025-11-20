function oblicz()
{
    let liczba=parseInt(document.getElementById('liczba').value);

    if(liczba==10)
    {
        document.getElementById('wynik').innerHTML="Ta liczba jest równa 10.";
    }
    else if(liczba>10)
    {
        document.getElementById('wynik').innerHTML="Ta liczba jest większa od 10.";
    }
    else
    {
        document.getElementById('wynik').innerHTML="Ta liczba jest mniejsza od 10.";
    }
}