import React, { Fragment, type ReactNode } from 'react'

export default function PracticeComponent() {
  return (
    <div>
        <List
        data={[
            {id: 1, name: "Rachel"},
            {id: 2, name: "Mimi"},
            {id: 3, name: "Yael"},
            {id: 4, name: "Daniel"},
            {id: 5, name: "Manman"},
            {id: 6, name: "Riri"},
            {id: 7, name: "Aila"},
            {id: 8, name: "Miri"},
            {id: 9, name: "Tzipi"},
            {id: 10, name: "Lali"},
        ]}
        getKey={person => person.id}
        getRow={person => <div>{person.name}</div>}
        />
    </div>
  )
}

type ListProps<T> = {
    data: T[]
    getKey: (item: T) => React.Key
    getRow: (item: T) => ReactNode
}
// <>...</> = <Frafment>...</Frafment> (They are both the same and they are not simple HTML tags but they wre special alements that can hold more than one HTML tags)
function List<T>({ data, getKey, getRow}: ListProps<T>) {
    return data.map(item => (
        <Fragment key={getKey(item)}>{getRow(item)}</Fragment>
    ))
}
