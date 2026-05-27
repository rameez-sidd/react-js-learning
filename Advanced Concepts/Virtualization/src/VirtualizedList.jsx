import React from 'react'
import AutoSizer from 'react-virtualized-auto-sizer';
import { FixedSizeList as List } from 'react-window'

const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

const Row = ({ index, style }) => (
    <div style={style} className='list-item'>
        {items[index]}
    </div>
)

const VirtualizedList = ({ height, itemHeight }) => {
    return (
        
        <AutoSizer>
            {
                ({ width }) => (
                    <List  height={height} width={width} itemSize={itemHeight} itemCount={1000}>
                        {Row}
                    </List>
                )
            }


        </AutoSizer>
    )
}

export default VirtualizedList