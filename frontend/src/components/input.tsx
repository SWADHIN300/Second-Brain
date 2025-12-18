
export function Input({reference,placeholder}:{placeholder:string,reference?:any}){
    return <div>
      <input type="text" placeholder={placeholder} ref={reference} className="px-4 py-2 border rounded-md m-1"/>
    </div>
}