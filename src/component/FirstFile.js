import React from 'react';
function FirstFile() {
    function handleDoubleClick() {
        alert('text was double-click');
    }
    return (
        <div>
            <h1>Double click event</h1>
            <p onDoubleClick={handleDoubleClick}>double click this text</p>
        </div>
    );
}
export default FirstFile;