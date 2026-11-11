# Rscript --vanilla scripts/test-u6-sampling.R REPOSITORY SCRATCH_WORK
args <- commandArgs(trailingOnly=TRUE)
repo <- normalizePath(args[1],mustWork=TRUE)
setwd(normalizePath(args[2],mustWork=TRUE))
near <- function(a,b,tol=1e-9) stopifnot(max(abs(a-b))<tol)
env <- new.env(parent=globalenv())
png('u6-check-%02d.png',width=1400,height=900)
for (file in c('06-introInferenciaExsR.Rmd','exercises/04-Muestreo.Rmd')) {
  code <- tempfile(fileext='.R')
  knitr::purl(file.path(repo,file),output=code,quiet=TRUE)
  sys.source(code,envir=env)
}
dev.off()
# Finite sample probabilities and minimal integer sample sizes.
near(2*pnorm(1.5)-1,.8663855975,tol=1e-9)
for (case in list(c(4,1,.90,44),c(sqrt(.4),.5,.95,7),c(sqrt(4.5),1,.95,18))) {
  probability <- function(n) 2*pnorm(case[2]*sqrt(n)/case[1])-1
  stopifnot(probability(case[4])>=case[3],probability(case[4]-1)<case[3])
}
near(2*pnorm(.5/sqrt(.4/10))-1,.9875806693,tol=1e-9)
# Empirical CDF: ties contribute their full multiplicity.
near(ecdf(c(0,0,1))(0),2/3)
near(ecdf(c(0,0,1))(1),1)
# Independent Monte Carlo verification of chi-square, t, normalized F laws.
set.seed(617)
n <- 9; n2 <- 12; B <- 40000
x <- matrix(rnorm(n*B,mean=7,sd=3),nrow=n)
y <- matrix(rnorm(n2*B,mean=-2,sd=5),nrow=n2)
means <- colMeans(x)
vars <- colSums((x-rep(means,each=n))^2)/(n-1)
vars2 <- colSums((y-rep(colMeans(y),each=n2))^2)/(n2-1)
q <- (n-1)*vars/9
t <- (means-7)/sqrt(vars/n)
f <- (vars/9)/(vars2/25)
near(mean(q),n-1,tol=.08)
near(mean(t<=qt(.95,n-1)),.95,tol=.006)
near(mean(f<=qf(.95,n-1,n2-1)),.95,tol=.006)
stopifnot(abs(cor(means,vars))<.02)
# Gumbel transformation: scale exp(-theta), shape n for the sum.
theta <- .7; shape <- 4
near(integrate(function(z) dgamma(z,shape=shape,scale=exp(-theta)),0,Inf,rel.tol=1e-11)$value,1)
near(pgamma(3,shape=shape,scale=exp(-theta)),pgamma(3*exp(theta),shape=shape))
cat('PASS: U6/exercise chunks, sample-size minimality, ECDF ties, chi-square/t/F, Gamma scale.\n')
