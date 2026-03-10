function div (x, y,done) {
    if (y === 0)
      return done (Error ('Cannot divide by zero'))
    else
      return  done (null, x / y)
  }
  
  div (6, 0, function (err, result) {
    // *always* check for err
    if (err)
      console.log ('error', err.message, err.stack)
    else
      console.log ('result', result)
  })