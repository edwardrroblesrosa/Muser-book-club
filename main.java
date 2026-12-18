public class Main{
    public static void main(String args[]){
        Shelf <String> shelf = new Shelf();

        shelf.addBook("Project Hail Mary");
        shelf.addBook("Animal Farm");
        shelf.addBook("Heated Rivalry");

        shelf.printShelf();
    }
}