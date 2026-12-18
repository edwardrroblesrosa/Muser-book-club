import java.util.ArrayList;
import java.util.List;

public class ReadingLog<E>{
    protected List<E> log;
    protected Book book; 

    public ReadingLog(){
        log = new ArrayList<>(); 
    }

    public void addToLog(E book){
        log.add(book);
    }
    
}