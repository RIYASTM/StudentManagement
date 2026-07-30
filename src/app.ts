import express from 'express';
import path from 'path';
import studentRoutes from './routes/studentRouts';
import session from 'express-session';
import flash from 'connect-flash';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended : true}));

app.use(session({
    secret : 'student-management-secret',
    resave : false,
    saveUninitialized : false
}))

app.use(flash())

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));

app.use((req, res, next) => {
    
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');

    next();
})

app.use('/', studentRoutes);

export default app;