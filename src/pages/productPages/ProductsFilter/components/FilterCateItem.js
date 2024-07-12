import React from 'react';
import {Checkbox} from "@material-ui/core";

function FilterCateItem({category, handleAddChecked}) {



    return (
        <div className="flex items-center justify-start pl-1 py-1">
            <Checkbox
                color="primary"
                style={{padding:0}}
                value={category.title}
                onChange={e => handleAddChecked(e.target.value)}
            />
            <p className="text-xs pl-1">{category.title}</p>
        </div>
    );
}

export default FilterCateItem;