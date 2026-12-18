public class Book{

	public String title; 
    public String author; 
    public String genre; 
    public String ISBN; 

    public Book(String t, String a, String g, String i){
        this.title = t;
        this.author = a;
        this.genre = g; 
        this.ISBN = i;
    }
    @Override 
    public String toString(){
        return title + " " + author + " " + genre + " " + " " + ISBN;
    }
}