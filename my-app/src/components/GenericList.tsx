import type { ReactNode } from "react";


interface GenericListProps<T>{
    items: T[];
    getKey: (item:T) => string
    renderItem: (item : T) => ReactNode
    emptyMessage: string
}



function GenericList<T>({items, getKey, renderItem, emptyMessage}: GenericListProps<T>)  {
    if (items.length === 0){
        return <p>{emptyMessage}</p>
    }
  return (
    <div>
        {items.map((item) => (
            <div key={getKey(item)}>
                {renderItem(item)}
            </div>
        )
    )}
        </div>
  )
}

export default GenericList