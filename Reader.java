public class Reader<E>{
    protected String name; 
    protected Shelf<E> shelf; 
    protected ReadingLog<E> log; 

    public Reader(String name){
        this.name = name; 
        this.shelf = new Shelf<>();
        this.log = new ReadingLog<>();  
    }

    public void addBook(E book){
        shelf.addBook(book);
    }

    public void finishedReading(E book){
        if (shelf.checkBook(book) == true){
            shelf.removeBook(book);
            log.addToLog(book);
        }
        else{
            System.out.print("Book is not in your shelf!");
        }
    }
    
}